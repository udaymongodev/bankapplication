import { fail, ok } from "@/lib/api";
import { accountCreateSchema } from "@/validators/schemas";
import { getAuthFromRequest } from "@/lib/auth";
import { handleCreateAccount, handleGetAccounts } from "@/controllers/account.controller";
import { NextRequest } from "next/server";

export async function GET(req: NextRequest) {
  const auth = await getAuthFromRequest(req);
  if (!auth) return fail("Unauthorized.", 401);

  const accounts = await handleGetAccounts(auth.userId);
  return ok(accounts);
}

export async function POST(req: NextRequest) {
  const auth = await getAuthFromRequest(req);
  if (!auth) return fail("Unauthorized.", 401);

  try {
    const body = await req.json();
    const normalized = { ...body, initialBalance: Number(body.initialBalance ?? 0) };
    const parsed = accountCreateSchema.safeParse(normalized);
    if (!parsed.success) return fail("Invalid input.", 422);

    const account = await handleCreateAccount({
      userId: auth.userId,
      accountType: parsed.data.accountType,
      initialBalance: parsed.data.initialBalance,
    });
    return ok(account, 201);
  } catch (error) {
    return fail(error instanceof Error ? error.message : "Unable to create account.", 400);
  }
}
