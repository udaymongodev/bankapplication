"use client";

import { AppShell } from "@/components/app-shell";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

type BankCard = { id: string; name: string; last4: string; type: "debit" | "credit"; status: "active" | "frozen" };

const demoCards: BankCard[] = [
  { id: "CARD-1", name: "Primary Debit", last4: "2201", type: "debit", status: "active" },
  { id: "CARD-2", name: "Travel Credit", last4: "9144", type: "credit", status: "frozen" },
];

function statusPill(status: BankCard["status"]) {
  return status === "active" ? "border-emerald-100 bg-emerald-50 text-emerald-700" : "border-rose-100 bg-rose-50 text-rose-700";
}

export default function CardsPage() {
  return (
    <AppShell>
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <h2 className="mb-1 text-lg font-semibold text-slate-900">Cards</h2>
          <p className="text-sm text-slate-600">Manage card status, limits, and security controls.</p>

          <div className="mt-4 space-y-3">
            {demoCards.map((c) => (
              <div key={c.id} className="rounded-2xl border border-slate-200 bg-white p-4 hover:bg-slate-50">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-medium text-slate-900">{c.name}</p>
                    <p className="mt-1 text-xs text-slate-600">
                      {c.type.toUpperCase()} • •••• {c.last4}
                    </p>
                  </div>
                  <span className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium ${statusPill(c.status)}`}>
                    {c.status}
                  </span>
                </div>

                <div className="mt-3 flex flex-wrap gap-2">
                  <Button variant="outline">View PIN</Button>
                  <Button variant="outline">Set Limits</Button>
                  <Button variant={c.status === "active" ? "destructive" : "outline"}>
                    {c.status === "active" ? "Freeze" : "Unfreeze"}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <h2 className="mb-1 text-lg font-semibold text-slate-900">Security</h2>
          <p className="text-sm text-slate-600">Recommended controls for safer card usage.</p>

          <div className="mt-4 space-y-2 text-sm">
            {[
              { title: "Online payments", desc: "Enable when needed for shopping." },
              { title: "International usage", desc: "Allow for travel and cross-border purchases." },
              { title: "ATM withdrawals", desc: "Keep on with reasonable daily limits." },
            ].map((x) => (
              <div key={x.title} className="rounded-2xl border border-slate-200 bg-white px-4 py-3">
                <p className="font-medium text-slate-900">{x.title}</p>
                <p className="text-xs text-slate-600">{x.desc}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </AppShell>
  );
}

