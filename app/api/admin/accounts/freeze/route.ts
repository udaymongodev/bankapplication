import { NextRequest } from "next/server";
import { fail, ok } from "@/lib/api";
import { getAuthFromRequest, requireRole } from "@/lib/auth";
import { handleFreezeAccount } from "@/controllers/admin.controller";

export async function PATCH(req: NextRequest) {
  const auth = await getAuthFromRequest(req);
  if (!auth || !requireRole("admin", auth.role)) return fail("Forbidden.", 403);

  try {
    const body = await req.json();
    if (!body.accountId || typeof body.freeze !== "boolean") return fail("Invalid input.", 422);
    const account = await handleFreezeAccount(body.accountId, body.freeze);
    return ok(account);
  } catch (error) {
    return fail(error instanceof Error ? error.message : "Unable to update account.", 400);
  }
}
