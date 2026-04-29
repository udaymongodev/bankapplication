import { NextRequest } from "next/server";
import { fail, ok } from "@/lib/api";
import { getAuthFromRequest } from "@/lib/auth";
import { transactionSchema } from "@/validators/schemas";
import { handleCreateTransaction, handleGetTransactions } from "@/controllers/transaction.controller";

export async function GET(req: NextRequest) {
  const auth = await getAuthFromRequest(req);
  if (!auth) return fail("Unauthorized.", 401);

  const search = req.nextUrl.searchParams;
  const page = Number(search.get("page") || "1");
  const limit = Number(search.get("limit") || "10");
  const query = search.get("query") || "";
  const data = await handleGetTransactions(auth.userId, page, limit, query);
  return ok(data);
}

export async function POST(req: NextRequest) {
  const auth = await getAuthFromRequest(req);
  if (!auth) return fail("Unauthorized.", 401);

  try {
    const body = await req.json();
    const normalized = { ...body, amount: Number(body.amount) };
    const parsed = transactionSchema.safeParse(normalized);
    if (!parsed.success) return fail("Invalid input.", 422);

    const result = await handleCreateTransaction({
      userId: auth.userId,
      accountId: parsed.data.accountId,
      type: parsed.data.type,
      amount: parsed.data.amount,
      toAccountNumber: parsed.data.toAccountNumber,
      description: parsed.data.description,
    });
    return ok(result, 201);
  } catch (error) {
    return fail(error instanceof Error ? error.message : "Transaction failed.", 400);
  }
}
