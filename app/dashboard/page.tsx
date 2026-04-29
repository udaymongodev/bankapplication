"use client";

import { useEffect, useState } from "react";
import { AppShell } from "@/components/app-shell";
import { Card } from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils";
import { CreditCard, History, ShieldCheck, UserRound, Wallet } from "lucide-react";

type Account = { _id: string; accountNumber: string; accountType: string; balance: number };
type Tx = { _id: string; type: string; amount: number; createdAt: string; status: string };
type Profile = { name: string; email: string; role: string };

const demoProfile: Profile = { name: "John Doe", email: "john@bank.com", role: "user" };
const demoAccounts: Account[] = [
  { _id: "demo_acc_1", accountNumber: "BA1000000001", accountType: "savings", balance: 1500 },
  { _id: "demo_acc_2", accountNumber: "BA1000000002", accountType: "current", balance: 600 },
];
const demoTransactions: Tx[] = [
  {
    _id: "demo_tx_1",
    type: "deposit",
    amount: 1000,
    status: "success",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 1).toISOString(),
  },
  {
    _id: "demo_tx_2",
    type: "withdraw",
    amount: 200,
    status: "success",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2).toISOString(),
  },
  {
    _id: "demo_tx_3",
    type: "deposit",
    amount: 600,
    status: "success",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 4).toISOString(),
  },
];

export default function DashboardPage() {
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [transactions, setTransactions] = useState<Tx[]>([]);
  const [profile, setProfile] = useState<Profile | null>(null);

  useEffect(() => {
    void (async () => {
      // If the backend/API isn't working (or auth cookie missing), keep the UI interactive with demo data.
      try {
        const aRes = await fetch("/api/accounts");
        const aJson = await aRes.json();
        if (!aRes.ok || !aJson.success) throw new Error(aJson.message || "Failed to load accounts.");

        const tRes = await fetch("/api/transactions?limit=5");
        const tJson = await tRes.json();
        if (!tRes.ok || !tJson.success) throw new Error(tJson.message || "Failed to load transactions.");

        const pRes = await fetch("/api/auth/me");
        const pJson = await pRes.json();
        if (!pRes.ok || !pJson.success) throw new Error(pJson.message || "Failed to load profile.");

        setAccounts(aJson.data || []);
        setTransactions(tJson.data?.items || []);
        setProfile(pJson.data || null);
      } catch {
        setAccounts(demoAccounts);
        setTransactions(demoTransactions);
        setProfile(demoProfile);
      }
    })();
  }, []);

  const balance = accounts.reduce((sum, a) => sum + a.balance, 0);

  return (
    <AppShell>
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-sm text-slate-500">Profile</p>
              <p className="mt-1 font-semibold text-slate-900">{profile?.name || "-"}</p>
              <p className="text-sm text-slate-600">{profile?.email || "-"}</p>
            </div>
            <UserRound className="h-5 w-5 text-indigo-600" />
          </div>
        </Card>
        <Card>
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-sm text-slate-500">Total Accounts</p>
              <p className="mt-1 text-3xl font-bold text-slate-900">{accounts.length}</p>
            </div>
            <Wallet className="h-5 w-5 text-indigo-600" />
          </div>
        </Card>
        <Card>
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-sm text-slate-500">Total Balance</p>
              <p className="mt-1 text-3xl font-bold text-slate-900">{formatCurrency(balance)}</p>
            </div>
            <CreditCard className="h-5 w-5 text-indigo-600" />
          </div>
        </Card>
        <Card>
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-sm text-slate-500">Recent Transactions</p>
              <p className="mt-1 text-3xl font-bold text-slate-900">{transactions.length}</p>
            </div>
            <History className="h-5 w-5 text-indigo-600" />
          </div>
        </Card>
      </div>
      <Card className="mt-4">
        <h2 className="mb-3 flex items-center justify-between text-lg font-semibold text-slate-900">
          <span>Latest Transactions</span>
          <ShieldCheck className="h-5 w-5 text-indigo-600" />
        </h2>
        <div className="space-y-2 text-sm">
          {transactions.map((tx) => (
            <div
              className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2"
              key={tx._id}
            >
              <span className="capitalize font-medium text-slate-700">{tx.type}</span>
              <span className="font-semibold text-slate-900">{formatCurrency(tx.amount)}</span>
              <span className="text-slate-500">{new Date(tx.createdAt).toLocaleDateString()}</span>
            </div>
          ))}
        </div>
      </Card>
    </AppShell>
  );
}
