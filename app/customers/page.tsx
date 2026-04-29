"use client";

import { AppShell } from "@/components/app-shell";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useMemo, useState } from "react";

type Customer = { id: string; name: string; email: string; status: "active" | "review" | "blocked" };

const demoCustomers: Customer[] = [
  { id: "C-1001", name: "John Doe", email: "john@bank.com", status: "active" },
  { id: "C-1002", name: "Aisha Khan", email: "aisha@bank.com", status: "review" },
  { id: "C-1003", name: "Michael Smith", email: "michael@bank.com", status: "active" },
  { id: "C-1004", name: "Sara Lee", email: "sara@bank.com", status: "blocked" },
];

function statusBadge(status: Customer["status"]) {
  if (status === "active") return "border-emerald-100 bg-emerald-50 text-emerald-700";
  if (status === "blocked") return "border-rose-100 bg-rose-50 text-rose-700";
  return "border-amber-100 bg-amber-50 text-amber-800";
}

export default function CustomersPage() {
  const [q, setQ] = useState("");

  const rows = useMemo(() => {
    const query = q.trim().toLowerCase();
    if (!query) return demoCustomers;
    return demoCustomers.filter((c) => {
      return c.name.toLowerCase().includes(query) || c.email.toLowerCase().includes(query) || c.id.toLowerCase().includes(query);
    });
  }, [q]);

  return (
    <AppShell>
      <Card>
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">Customers</h2>
            <p className="text-sm text-slate-600">Search and review customer profiles.</p>
          </div>
          <div className="w-full md:w-80">
            <Input placeholder="Search by name, email, ID" value={q} onChange={(e) => setQ(e.target.value)} />
          </div>
        </div>

        <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200 bg-white">
          <div className="grid grid-cols-12 gap-2 border-b border-slate-200 bg-slate-50 px-4 py-3 text-xs font-semibold uppercase tracking-wide text-slate-600">
            <div className="col-span-3">Customer</div>
            <div className="col-span-5">Email</div>
            <div className="col-span-2">ID</div>
            <div className="col-span-2 text-right">Status</div>
          </div>
          <div className="divide-y divide-slate-100">
            {rows.map((c) => (
              <div key={c.id} className="grid grid-cols-12 gap-2 px-4 py-3 text-sm hover:bg-slate-50">
                <div className="col-span-3 font-medium text-slate-900">{c.name}</div>
                <div className="col-span-5 text-slate-700">{c.email}</div>
                <div className="col-span-2 font-mono text-xs text-slate-600">{c.id}</div>
                <div className="col-span-2 text-right">
                  <span className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium ${statusBadge(c.status)}`}>
                    {c.status}
                  </span>
                </div>
              </div>
            ))}
            {!rows.length && <div className="px-4 py-8 text-center text-sm text-slate-600">No customers found.</div>}
          </div>
        </div>
      </Card>
    </AppShell>
  );
}

