"use client";

import { useEffect, useState } from "react";
import { AppShell } from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils";

type User = { _id: string; name: string; email: string; role: string };
type Account = { _id: string; accountNumber: string; accountType: string; balance: number; isFrozen: boolean };

const demoUsers: User[] = [
  { _id: "demo_user_1", name: "Admin User", email: "admin@bank.com", role: "admin" },
  { _id: "demo_user_2", name: "John Doe", email: "john@bank.com", role: "user" },
];

const demoAccounts: Account[] = [
  { _id: "demo_acc_1", accountNumber: "BA1000000001", accountType: "savings", balance: 1500, isFrozen: false },
  { _id: "demo_acc_2", accountNumber: "BA1000000002", accountType: "current", balance: 600, isFrozen: true },
];

export default function AdminPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [accounts, setAccounts] = useState<Account[]>([]);

  useEffect(() => {
    const load = async () => {
      try {
        const [uRes, aRes] = await Promise.all([fetch("/api/admin/users"), fetch("/api/admin/accounts")]);
        const [uData, aData] = await Promise.all([uRes.json(), aRes.json()]);
        if (!uRes.ok || !uData.success) throw new Error(uData.message || "Failed to load users.");
        if (!aRes.ok || !aData.success) throw new Error(aData.message || "Failed to load accounts.");
        setUsers(uData.data?.users || []);
        setAccounts(aData.data?.accounts || []);
      } catch {
        setUsers(demoUsers);
        setAccounts(demoAccounts);
      }
    };
    void load();
  }, []);

  async function toggleFreeze(accountId: string, freeze: boolean) {
    try {
      const res = await fetch("/api/admin/accounts/freeze", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ accountId, freeze }),
      });
      const body = await res.json();
      if (!res.ok || !body.success) throw new Error(body.message || "Failed to update account.");

      const [uRes, aRes] = await Promise.all([fetch("/api/admin/users"), fetch("/api/admin/accounts")]);
      const [uData, aData] = await Promise.all([uRes.json(), aRes.json()]);
      if (uRes.ok && uData.success) setUsers(uData.data?.users || []);
      if (aRes.ok && aData.success) setAccounts(aData.data?.accounts || []);
    } catch {
      setAccounts((prev) => prev.map((a) => (a._id === accountId ? { ...a, isFrozen: freeze } : a)));
    }
  }

  return (
    <AppShell>
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <h2 className="mb-3 text-lg font-semibold">Users</h2>
          {users.map((u) => (
            <div className="border-b border-slate-100 py-2 text-sm last:border-b-0" key={u._id}>
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="font-medium text-slate-900">{u.name}</p>
                  <p className="text-sm text-slate-600">{u.email}</p>
                </div>
                <span className="inline-flex items-center rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700">
                  {u.role}
                </span>
              </div>
            </div>
          ))}
        </Card>
        <Card>
          <h2 className="mb-3 text-lg font-semibold">Accounts</h2>
          {accounts.map((a) => (
            <div className="mb-2 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm" key={a._id}>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-medium text-slate-900">{a.accountNumber}</p>
                  <p className="mt-1 capitalize text-slate-600">{a.accountType}</p>
                  <p className="mt-2 text-slate-900">
                    <span className="text-sm text-slate-600">Balance:</span> <span className="font-semibold">{formatCurrency(a.balance)}</span>
                  </p>
                </div>
                {a.isFrozen ? (
                  <span className="inline-flex items-center rounded-full border border-rose-100 bg-rose-50 px-3 py-1 text-xs font-medium text-rose-700">
                    Frozen
                  </span>
                ) : (
                  <span className="inline-flex items-center rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
                    Active
                  </span>
                )}
              </div>
              <div className="mt-2">
                <Button onClick={() => toggleFreeze(a._id, !a.isFrozen)} variant={a.isFrozen ? "outline" : "destructive"}>
                  {a.isFrozen ? "Unfreeze" : "Freeze"}
                </Button>
              </div>
            </div>
          ))}
        </Card>
      </div>
    </AppShell>
  );
}
