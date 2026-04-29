import { cookies } from "next/headers";
import { fail, ok } from "@/lib/api";
import { registerSchema } from "@/validators/schemas";
import { handleRegister } from "@/controllers/auth.controller";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = registerSchema.safeParse(body);
    if (!parsed.success) return fail("Invalid input.", 422);

    const result = await handleRegister(parsed.data);
    const cookieStore = await cookies();
    cookieStore.set("token", result.token, { httpOnly: true, sameSite: "strict", secure: process.env.NODE_ENV === "production", path: "/" });
    return ok(result.user, 201);
  } catch (error) {
    return fail(error instanceof Error ? error.message : "Registration failed.", 400);
  }
}
