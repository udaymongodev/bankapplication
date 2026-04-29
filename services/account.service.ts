import Account from "@/models/Account";
import User from "@/models/User";
import { connectToDatabase } from "@/lib/db";

function generateAccountNumber() {
  const random = Math.floor(1000000000 + Math.random() * 9000000000);
  return `BA${random}`;
}

export async function createAccount(input: {
  userId: string;
  accountType: "savings" | "current";
  initialBalance: number;
}) {
  await connectToDatabase();
  const user = await User.findById(input.userId);
  if (!user) throw new Error("User not found.");

  const account = await Account.create({
    userId: input.userId,
    accountType: input.accountType,
    balance: input.initialBalance,
    accountNumber: generateAccountNumber(),
  });

  return account;
}

export async function getAccountsByUser(userId: string) {
  await connectToDatabase();
  return Account.find({ userId }).sort({ createdAt: -1 });
}
