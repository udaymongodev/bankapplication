import mongoose from "mongoose";
import Account from "@/models/Account";
import Transaction from "@/models/Transaction";
import { connectToDatabase } from "@/lib/db";

async function ensureOwnedAccount(accountId: string, userId: string) {
  const account = await Account.findOne({ _id: accountId, userId });
  if (!account) throw new Error("Account not found.");
  if (account.isFrozen) throw new Error("Account is frozen.");
  return account;
}

export async function createTransaction(input: {
  userId: string;
  accountId: string;
  type: "deposit" | "withdraw" | "transfer";
  amount: number;
  toAccountNumber?: string;
  description?: string;
}) {
  await connectToDatabase();
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const account = await ensureOwnedAccount(input.accountId, input.userId);

    if (input.type === "deposit") {
      account.balance += input.amount;
      await account.save({ session });
      await Transaction.create(
        [{ accountId: account._id, type: "deposit", amount: input.amount, status: "success", description: input.description }],
        { session },
      );
    }

    if (input.type === "withdraw") {
      if (account.balance < input.amount) throw new Error("Insufficient balance.");
      account.balance -= input.amount;
      await account.save({ session });
      await Transaction.create(
        [{ accountId: account._id, type: "withdraw", amount: input.amount, status: "success", description: input.description }],
        { session },
      );
    }

    if (input.type === "transfer") {
      if (!input.toAccountNumber) throw new Error("Target account number is required.");
      const target = await Account.findOne({ accountNumber: input.toAccountNumber });
      if (!target) throw new Error("Target account not found.");
      if (target.isFrozen) throw new Error("Target account is frozen.");
      if (account.balance < input.amount) throw new Error("Insufficient balance.");

      account.balance -= input.amount;
      target.balance += input.amount;
      await account.save({ session });
      await target.save({ session });

      await Transaction.create(
        [
          {
            accountId: account._id,
            toAccountId: target._id,
            type: "transfer",
            amount: input.amount,
            status: "success",
            description: input.description || `Transfer to ${target.accountNumber}`,
          },
        ],
        { session },
      );
    }

    await session.commitTransaction();
    return { message: "Transaction successful." };
  } catch (error) {
    await session.abortTransaction();
    throw error;
  } finally {
    session.endSession();
  }
}

export async function getTransactionsByUser(userId: string, page = 1, limit = 10, query = "") {
  await connectToDatabase();
  const accounts = await Account.find({ userId }).select("_id");
  const accountIds = accounts.map((a) => a._id);
  const searchFilter = query
    ? { $or: [{ type: { $regex: query, $options: "i" } }, { description: { $regex: query, $options: "i" } }] }
    : {};

  const filter = { accountId: { $in: accountIds }, ...searchFilter };
  const skip = (page - 1) * limit;
  const [items, total] = await Promise.all([
    Transaction.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit),
    Transaction.countDocuments(filter),
  ]);

  return { items, page, limit, total, totalPages: Math.ceil(total / limit) };
}
