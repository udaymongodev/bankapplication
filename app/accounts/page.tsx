"use client";

import { FormEvent, useEffect, useState } from "react";
import { AppShell } from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { formatCurrency } from "@/lib/utils";

type Account = { _id: string; accountNumber: string; accountType: string; balance: number; isFrozen: boolean };

const demoAccounts: Account[] = [
  { _id: "demo_acc_1", accountNumber: "BA1000000001", accountType: "savings", balance: 1500, isFrozen: false },
  { _id: "demo_acc_2", accountNumber: "BA1000000002", accountType: "current", balance: 600, isFrozen: true },
];

export default function AccountsPage() {
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [accountType, setAccountType] = useState("savings");
  const [initialBalance, setInitialBalance] = useState("0");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const loadAccounts = async () => {
      try {
        const res = await fetch("/api/accounts");
        const data = await res.json();
        if (!res.ok || !data.success) throw new Error(data.message || "Failed to load accounts.");
        setAccounts(data.data || []);
      } catch {
        setAccounts(demoAccounts);
      }
    };
    void loadAccounts();
  }, []);

  async function onCreate(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/accounts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ accountType, initialBalance: Number(initialBalance) }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.message || "Failed to create account.");

      setInitialBalance("0");
      const refreshed = await fetch("/api/accounts");
      const refreshedJson = await refreshed.json();
      if (refreshed.ok && refreshedJson.success) setAccounts(refreshedJson.data || []);
    } catch {
      const newAcc: Account = {
        _id: `demo_acc_${Date.now()}`,
        accountNumber: `BA${Math.floor(1000000000 + Math.random() * 9000000000)}`,
        accountType,
        balance: Number(initialBalance),
        isFrozen: false,
      };
      setAccounts((prev) => [newAcc, ...prev]);
      setInitialBalance("0");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AppShell>
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <h2 className="mb-3 text-lg font-semibold text-slate-900">Create Account</h2>
          <form className="space-y-3" onSubmit={onCreate}>
            <Select value={accountType} onChange={(e) => setAccountType(e.target.value)}>
              <option value="savings">Savings</option>
              <option value="current">Current</option>
            </Select>
            <Input type="number" min="0" value={initialBalance} onChange={(e) => setInitialBalance(e.target.value)} />
            <Button disabled={loading} type="submit">
              {loading ? "Creating..." : "Create"}
            </Button>
          </form>
        </Card>
        <Card>
          <h2 className="mb-3 text-lg font-semibold text-slate-900">My Accounts</h2>
          <div className="space-y-2 text-sm">
            {accounts.map((a) => (
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4" key={a._id}>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-medium text-slate-900">{a.accountNumber}</p>
                    <p className="mt-1 capitalize text-slate-600">{a.accountType}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-slate-500">Balance</p>
                    <p className="font-semibold text-slate-900">{formatCurrency(a.balance)}</p>
                  </div>
                </div>

                <div className="mt-3 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700">
                    {a.accountType}
                  </span>
                  {a.isFrozen ? (
                    <span className="inline-flex items-center rounded-full bg-red-50 px-3 py-1 text-xs font-medium text-red-700">
                      Frozen
                    </span>
                  ) : (
                    <span className="inline-flex items-center rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
                      Active
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </AppShell>
  );
}
