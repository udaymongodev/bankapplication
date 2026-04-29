import { createTransaction, getTransactionsByUser } from "@/services/transaction.service";

export async function handleCreateTransaction(payload: {
  userId: string;
  accountId: string;
  type: "deposit" | "withdraw" | "transfer";
  amount: number;
  toAccountNumber?: string;
  description?: string;
}) {
  return createTransaction(payload);
}

export async function handleGetTransactions(userId: string, page: number, limit: number, query: string) {
  return getTransactionsByUser(userId, page, limit, query);
}
