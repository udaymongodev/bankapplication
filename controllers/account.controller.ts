import { createAccount, getAccountsByUser } from "@/services/account.service";

export async function handleCreateAccount(payload: {
  userId: string;
  accountType: "savings" | "current";
  initialBalance: number;
}) {
  return createAccount(payload);
}

export async function handleGetAccounts(userId: string) {
  return getAccountsByUser(userId);
}
