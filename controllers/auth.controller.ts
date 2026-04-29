import { loginUser, registerUser } from "@/services/auth.service";

export async function handleRegister(payload: { name: string; email: string; password: string }) {
  return registerUser(payload);
}

export async function handleLogin(payload: { email: string; password: string }) {
  return loginUser(payload);
}
