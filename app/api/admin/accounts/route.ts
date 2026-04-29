import { NextRequest } from "next/server";
import { fail, ok } from "@/lib/api";
import { getAuthFromRequest, requireRole } from "@/lib/auth";
import { handleAdminOverview } from "@/controllers/admin.controller";

export async function GET(req: NextRequest) {
  const auth = await getAuthFromRequest(req);
  if (!auth || !requireRole("admin", auth.role)) return fail("Forbidden.", 403);

  const data = await handleAdminOverview();
  return ok({ accounts: data.accounts, transactions: data.transactions });
}
