import User from "@/models/User";
import { comparePassword, hashPassword, signJwt } from "@/lib/auth";
import { connectToDatabase } from "@/lib/db";

export async function registerUser(input: { name: string; email: string; password: string }) {
  await connectToDatabase();
  const exists = await User.findOne({ email: input.email.toLowerCase() });
  if (exists) throw new Error("User already exists.");

  const user = await User.create({
    name: input.name,
    email: input.email.toLowerCase(),
    password: await hashPassword(input.password),
    role: "user",
  });

  return {
    token: signJwt({ userId: user._id.toString(), role: user.role, email: user.email }),
    user: { id: user._id.toString(), name: user.name, email: user.email, role: user.role },
  };
}

export async function loginUser(input: { email: string; password: string }) {
  await connectToDatabase();
  const user = await User.findOne({ email: input.email.toLowerCase() });
  if (!user) throw new Error("Invalid credentials.");

  const isMatch = await comparePassword(input.password, user.password);
  if (!isMatch) throw new Error("Invalid credentials.");

  return {
    token: signJwt({ userId: user._id.toString(), role: user.role, email: user.email }),
    user: { id: user._id.toString(), name: user.name, email: user.email, role: user.role },
  };
}
