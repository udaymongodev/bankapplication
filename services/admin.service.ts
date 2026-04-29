import Account from "@/models/Account";
import Transaction from "@/models/Transaction";
import User from "@/models/User";
import { connectToDatabase } from "@/lib/db";

export async function getAdminOverview() {
  await connectToDatabase();
  const [users, accounts, transactions] = await Promise.all([
    User.find({}, "-password").sort({ createdAt: -1 }),
    Account.find({}).sort({ createdAt: -1 }).populate("userId", "name email"),
    Transaction.find({}).sort({ createdAt: -1 }).limit(200),
  ]);

  return { users, accounts, transactions };
}

export async function freezeAccount(accountId: string, freeze: boolean) {
  await connectToDatabase();
  const account = await Account.findByIdAndUpdate(accountId, { isFrozen: freeze }, { new: true });
  if (!account) throw new Error("Account not found.");
  return account;
}
