"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const personalItems = [
  { title: "Savings Account", desc: "Earn interest with secure digital access and monthly statements." },
  { title: "Current Account", desc: "Smooth day-to-day banking for salary and bill payments." },
  { title: "Fixed Deposit", desc: "Predictable returns with flexible tenure choices." },
];

const serviceItems = [
  { title: "Fund Transfer", desc: "Instant transfer between your linked bank accounts." },
  { title: "Bill Payments", desc: "Pay electricity, mobile and utility bills in one place." },
  { title: "Card Controls", desc: "Freeze, unfreeze and set card limits for better security." },
];

const supportItems = [
  { title: "24/7 Help Desk", desc: "Reach support anytime for urgent banking assistance." },
  { title: "Raise a Ticket", desc: "Track issue status with clear resolution updates." },
  { title: "Branch Locator", desc: "Find nearest branch and service timings quickly." },
];

const sectionMap = {
  personal: personalItems,
  services: serviceItems,
  support: supportItems,
} as const;

type SectionKey = keyof typeof sectionMap;

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [activeSection, setActiveSection] = useState<SectionKey>("personal");

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Login failed.");

      setSuccess("Login successful. Redirecting to dashboard...");
      window.setTimeout(() => {
        router.replace("/dashboard");
      }, 700);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to login.");
      setSuccess("");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-white">
      <header className="border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-800 text-white">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M12 2L3 7v2l9-5 9 5V7l-9-5Z" fill="currentColor" />
                <path d="M4 10v10h6v-6h4v6h6V10l-8 4-8-4Z" fill="currentColor" opacity="0.95" />
              </svg>
            </div>
            <div className="leading-tight">
              <div className="text-sm font-semibold tracking-wide text-slate-900">eBank</div>
              <div className="text-[11px] text-slate-600">Secure Online Banking</div>
            </div>
          </div>
          <nav className="hidden items-center gap-2 text-xs md:flex">
            {(Object.keys(sectionMap) as SectionKey[]).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setActiveSection(key)}
                className={[
                  "rounded-full px-3 py-1.5 font-medium capitalize transition-colors",
                  activeSection === key
                    ? "bg-slate-800 text-white"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900",
                ].join(" ")}
              >
                {key}
              </button>
            ))}
          </nav>
          <Link
            href="/login"
            aria-current="page"
            className="hidden rounded-full border border-slate-200 bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700 md:inline-flex"
          >
            Login
          </Link>
        </div>
      </header>

      <div className="mx-auto flex w-full max-w-6xl items-stretch gap-6 px-4 pb-4 pt-6">
        <div className="hidden w-5/12 items-center md:flex">
          <div className="relative w-full overflow-hidden rounded-3xl border border-slate-200 bg-white p-8 text-slate-900 shadow-sm">
            <div className="pointer-events-none absolute inset-0 opacity-60 bg-[radial-gradient(closest-side_at_20%_10%,theme(colors.indigo.50),transparent_60%),radial-gradient(closest-side_at_90%_40%,theme(colors.sky.50),transparent_55%)]" />

            <div className="relative flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-800 text-white shadow-sm">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                    <path d="M12 2L3 7v2l9-5 9 5V7l-9-5Z" fill="currentColor" />
                    <path d="M4 10v10h6v-6h4v6h6V10l-8 4-8-4Z" fill="currentColor" opacity="0.95" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900">eBank Portal</p>
                  <p className="text-xs text-slate-600">Secure access</p>
                </div>
              </div>
            </div>

            <h1 className="relative mt-6 text-3xl font-bold tracking-tight text-slate-900">Secure access to your banking</h1>
            <p className="relative mt-2 max-w-sm text-sm leading-relaxed text-slate-700">
              Professional digital banking with trusted security and simple account management.
            </p>

            <div className="relative mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                className="inline-flex items-center justify-center rounded-xl bg-slate-800 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-slate-700"
                onClick={() => setActiveSection("services")}
              >
                Explore Services
              </button>
              <button
                type="button"
                className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                onClick={() => setActiveSection("support")}
              >
                Get Support
              </button>
            </div>

            <div className="relative mt-7 rounded-2xl bg-white p-4 ring-1 ring-slate-200">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-slate-700">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                    <path d="M12 2l7 4v6c0 5-3 9-7 10-4-1-7-5-7-10V6l7-4Z" fill="currentColor" opacity="0.9" />
                    <path d="M8.5 12l2.2 2.2L15.8 9.1" stroke="#334155" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900">Secure login</p>
                  <p className="text-xs text-slate-600">Protected session</p>
                </div>
              </div>

              <div className="mt-4">
                <svg viewBox="0 0 520 180" className="h-28 w-full" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <path d="M30 120V70L260 25l230 45v50" fill="rgba(51,65,85,0.08)" stroke="rgba(51,65,85,0.35)" strokeWidth="2" />
                  <path d="M95 120V86l165-35 165 35v34" fill="rgba(99,102,241,0.06)" stroke="rgba(51,65,85,0.3)" strokeWidth="2" />
                  <circle cx="190" cy="92" r="18" fill="rgba(99,102,241,0.12)" />
                  <circle cx="260" cy="82" r="14" fill="rgba(99,102,241,0.16)" />
                  <circle cx="330" cy="92" r="18" fill="rgba(99,102,241,0.12)" />
                  <path d="M60 145h400" stroke="rgba(51,65,85,0.45)" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        <div className="flex w-full items-center justify-center md:w-7/12">
          <div className="w-full max-w-md space-y-4">
            <div className="text-center md:hidden">
              <p className="text-sm font-medium text-slate-700">eBank</p>
              <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">Sign in</h1>
              <p className="mt-1 text-sm text-slate-600">Secure access.</p>
            </div>

            <Card className="space-y-5 rounded-3xl border-slate-200 p-6 shadow-md">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">eBank Login</h2>
                  <p className="mt-1 text-sm text-slate-600">Sign in securely</p>
                </div>
                <span className="inline-flex items-center rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
                  Protected
                </span>
              </div>

              <form className="space-y-3" onSubmit={onSubmit}>
                <div className="space-y-1">
                  <p className="text-sm font-semibold text-slate-900">Email</p>
                  <Input placeholder="Enter email" value={email} onChange={(e) => setEmail(e.target.value)} />
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-semibold text-slate-900">Password</p>
                  <Input placeholder="Enter password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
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
                  {loading ? "Signing in..." : "Login"}
                </Button>
              </form>

              <div className="mt-2 flex items-center justify-between gap-4 text-sm">
                <Link className="font-medium text-slate-700 hover:underline" href="/forgot-password">
                  Forgot password?
                </Link>
                <Link className="font-medium text-slate-700 hover:underline" href="/register">
                  New user? Register
                </Link>
              </div>
            </Card>

            <Card className="rounded-2xl border-slate-200 p-4">
              <div className="mb-3 flex items-center justify-between gap-2">
                <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-900">{activeSection}</h3>
                <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-700">
                  eBank Info
                </span>
              </div>
              <div className="space-y-2">
                {sectionMap[activeSection].map((item) => (
                  <div key={item.title} className="rounded-xl bg-slate-50 p-3">
                    <p className="text-sm font-semibold text-slate-900">{item.title}</p>
                    <p className="mt-1 text-xs text-slate-600">{item.desc}</p>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
