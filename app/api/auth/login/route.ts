import { cookies } from "next/headers";
import { fail, ok } from "@/lib/api";
import { loginSchema } from "@/validators/schemas";
import { handleLogin } from "@/controllers/auth.controller";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) return fail("Invalid input.", 422);

    const result = await handleLogin(parsed.data);
    const cookieStore = await cookies();
    cookieStore.set("token", result.token, { httpOnly: true, sameSite: "strict", secure: process.env.NODE_ENV === "production", path: "/" });
    return ok(result.user);
  } catch (error) {
    return fail(error instanceof Error ? error.message : "Login failed.", 401);
  }
}
