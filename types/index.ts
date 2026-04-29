export type UserRole = "user" | "admin";
export type AccountType = "savings" | "current";
export type TransactionType = "deposit" | "withdraw" | "transfer";
export type TransactionStatus = "success" | "failed";

export interface JwtPayload {
  userId: string;
  role: UserRole;
  email: string;
}
