import { cookies } from "next/headers";
import { ok } from "@/lib/api";

export async function POST() {
  const cookieStore = await cookies();
  cookieStore.set("token", "", { maxAge: 0, path: "/" });
  return ok({ message: "Logged out." });
}
