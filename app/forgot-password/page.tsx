"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const res = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.message || "Unable to process request.");
      setSuccess("If an account exists, password reset instructions have been sent.");
      setEmail("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-white p-4">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-center py-10">
        <Card className="w-full max-w-md space-y-5 rounded-3xl border-slate-200 p-6 shadow-md">
          <div>
            <h1 className="text-xl font-bold text-slate-900">Forgot Password</h1>
            <p className="mt-1 text-sm text-slate-600">Enter your email to receive reset instructions.</p>
          </div>

          <form className="space-y-3" onSubmit={onSubmit}>
            <div className="space-y-1">
              <p className="text-sm font-semibold text-slate-900">Email</p>
              <Input
                placeholder="Enter your registered email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            {error && (
              <p className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm font-medium text-red-700" role="alert">
                {error}
              </p>
            )}

            {success && (
              <p className="rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm font-medium text-emerald-800" role="status">
                {success}
              </p>
            )}

            <Button className="w-full rounded-2xl bg-slate-800 text-white hover:bg-slate-700" disabled={loading} type="submit">
              {loading ? "Sending..." : "Send reset instructions"}
            </Button>
          </form>

          <p className="text-center text-sm text-slate-600">
            Back to{" "}
            <Link className="font-medium text-slate-700 hover:underline" href="/login">
              Login
            </Link>
          </p>
        </Card>
      </div>
    </div>
  );
}

