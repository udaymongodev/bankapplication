"use client";

import { AppShell } from "@/components/app-shell";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/lib/utils";

type Loan = { id: string; product: string; principal: number; remaining: number; rateApr: number; status: "active" | "closed" };

const demoLoans: Loan[] = [
  { id: "LN-1021", product: "Personal Loan", principal: 5000, remaining: 3200, rateApr: 12.5, status: "active" },
  { id: "LN-0880", product: "Education Loan", principal: 10000, remaining: 0, rateApr: 9.2, status: "closed" },
];

export default function LoansPage() {
  return (
    <AppShell>
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <h2 className="mb-1 text-lg font-semibold text-slate-900">Loans</h2>
          <p className="text-sm text-slate-600">Track active loans and repayment status.</p>

          <div className="mt-4 space-y-3">
            {demoLoans.map((l) => (
              <div key={l.id} className="rounded-2xl border border-slate-200 bg-white p-4 hover:bg-slate-50">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-medium text-slate-900">{l.product}</p>
                    <p className="mt-1 text-xs text-slate-600">APR {l.rateApr}% • ID {l.id}</p>
                  </div>
                  <span
                    className={[
                      "inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium",
                      l.status === "active"
                        ? "border-emerald-100 bg-emerald-50 text-emerald-700"
                        : "border-slate-200 bg-slate-50 text-slate-700",
                    ].join(" ")}
                  >
                    {l.status}
                  </span>
                </div>

                <div className="mt-3 grid grid-cols-2 gap-3 text-sm">
                  <div className="rounded-xl bg-slate-50 px-3 py-2">
                    <p className="text-xs text-slate-600">Principal</p>
                    <p className="font-semibold text-slate-900">{formatCurrency(l.principal)}</p>
                  </div>
                  <div className="rounded-xl bg-slate-50 px-3 py-2">
                    <p className="text-xs text-slate-600">Remaining</p>
                    <p className="font-semibold text-slate-900">{formatCurrency(l.remaining)}</p>
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap gap-2">
                  <Button variant="outline">View Schedule</Button>
                  <Button disabled={l.status !== "active"}>Pay EMI</Button>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <h2 className="mb-1 text-lg font-semibold text-slate-900">Apply</h2>
          <p className="text-sm text-slate-600">Start a new loan request (UI placeholder).</p>
          <div className="mt-4 grid gap-2 text-sm">
            {["Personal Loan", "Home Loan", "Education Loan", "Vehicle Loan"].map((p) => (
              <button
                key={p}
                className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-left hover:bg-slate-50"
                type="button"
              >
                <p className="font-medium text-slate-900">{p}</p>
                <p className="text-xs text-slate-600">Check eligibility, rates, and documents.</p>
              </button>
            ))}
          </div>
        </Card>
      </div>
    </AppShell>
  );
}

