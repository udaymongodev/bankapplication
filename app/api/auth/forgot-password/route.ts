import { fail, ok } from "@/lib/api";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const email = typeof body?.email === "string" ? body.email.trim() : "";

    if (!email) return fail("Email is required.", 422);

    // Security best practice: respond with a generic success message even when account may not exist.
    return ok({ message: "If an account exists, reset instructions have been sent." });
  } catch {
    return fail("Unable to process request.", 400);
  }
}

