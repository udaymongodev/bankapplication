import { z } from "zod";

export const registerSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export const accountCreateSchema = z.object({
  accountType: z.enum(["savings", "current"]),
  initialBalance: z.number().min(0).default(0),
});

export const transactionSchema = z.object({
  accountId: z.string().min(1),
  type: z.enum(["deposit", "withdraw", "transfer"]),
  amount: z.number().positive(),
  toAccountNumber: z.string().optional(),
  description: z.string().optional(),
});
