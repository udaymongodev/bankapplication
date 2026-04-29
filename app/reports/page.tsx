"use client";

import { AppShell } from "@/components/app-shell";
import { Card } from "@/components/ui/card";

const tiles = [
  { title: "Net Inflow", value: "$12,480", hint: "Last 30 days" },
  { title: "Avg. Daily Balance", value: "$2,140", hint: "Last 30 days" },
  { title: "Transfers", value: "42", hint: "Last 30 days" },
  { title: "Bills Paid", value: "8", hint: "Last 30 days" },
];

export default function ReportsPage() {
  return (
    <AppShell>
      <div className="grid gap-4">
        <Card>
          <h2 className="text-lg font-semibold text-slate-900">Reports</h2>
          <p className="text-sm text-slate-600">Snapshot analytics (demo UI).</p>
        </Card>

        <div className="grid gap-4 md:grid-cols-4">
          {tiles.map((t) => (
            <Card key={t.title} className="p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{t.title}</p>
              <p className="mt-2 text-2xl font-bold text-slate-900">{t.value}</p>
              <p className="mt-1 text-xs text-slate-600">{t.hint}</p>
            </Card>
          ))}
        </div>

        <Card>
          <h3 className="text-base font-semibold text-slate-900">Export</h3>
          <p className="mt-1 text-sm text-slate-600">Add CSV/PDF exports here when you’re ready.</p>
          <div className="mt-4 grid gap-2 text-sm md:grid-cols-3">
            {["Account statement", "Transaction history", "Tax summary"].map((x) => (
              <div key={x} className="rounded-2xl border border-slate-200 bg-white px-4 py-3">
                <p className="font-medium text-slate-900">{x}</p>
                <p className="text-xs text-slate-600">Choose date range, then export.</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </AppShell>
  );
}

