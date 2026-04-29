import { NextRequest } from "next/server";
import { fail, ok } from "@/lib/api";
import { getAuthFromRequest } from "@/lib/auth";
import { connectToDatabase } from "@/lib/db";
import User from "@/models/User";

export async function GET(req: NextRequest) {
  const auth = await getAuthFromRequest(req);
  if (!auth) return fail("Unauthorized.", 401);
  await connectToDatabase();
  const user = await User.findById(auth.userId).select("-password");
  return ok(user);
}
