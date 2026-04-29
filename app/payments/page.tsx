"use client";

import { AppShell } from "@/components/app-shell";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { FormEvent, useState } from "react";

export default function PaymentsPage() {
  const [type, setType] = useState("bill");
  const [to, setTo] = useState("");
  const [amount, setAmount] = useState("0");

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    // UI-only for now; keeps the app navigable and consistent with the rest of the demo experience.
    setTo("");
    setAmount("0");
  }

  return (
    <AppShell>
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <h2 className="mb-3 text-lg font-semibold text-slate-900">Make a Payment</h2>
          <form className="space-y-3" onSubmit={onSubmit}>
            <Select value={type} onChange={(e) => setType(e.target.value)}>
              <option value="bill">Bill Payment</option>
              <option value="transfer">Bank Transfer</option>
              <option value="mobile">Mobile Top-up</option>
            </Select>
            <Input
              placeholder={type === "transfer" ? "Beneficiary / Account number" : "Biller / Payee"}
              value={to}
              onChange={(e) => setTo(e.target.value)}
            />
            <Input type="number" min="1" value={amount} onChange={(e) => setAmount(e.target.value)} />
            <Button type="submit">Continue</Button>
          </form>
        </Card>

        <Card>
          <h2 className="mb-3 text-lg font-semibold text-slate-900">Scheduled & Recent</h2>
          <div className="space-y-2 text-sm">
            {[
              { label: "Electricity bill", meta: "Monthly • Due in 3 days", amount: "$45.00" },
              { label: "Mobile top-up", meta: "One-time • Completed", amount: "$10.00" },
              { label: "Transfer to BA1000000099", meta: "Weekly • Scheduled", amount: "$150.00" },
            ].map((p) => (
              <div key={p.label} className="rounded-2xl border border-slate-200 bg-white px-4 py-3 hover:bg-slate-50">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-medium text-slate-900">{p.label}</p>
                    <p className="text-xs text-slate-600">{p.meta}</p>
                  </div>
                  <p className="shrink-0 font-semibold text-slate-900">{p.amount}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </AppShell>
  );
}

