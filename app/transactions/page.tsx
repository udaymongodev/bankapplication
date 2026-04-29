"use client";

import { FormEvent, useEffect, useState } from "react";
import { AppShell } from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { formatCurrency } from "@/lib/utils";

type Account = { _id: string; accountNumber: string };
type Tx = { _id: string; type: string; amount: number; description?: string; createdAt: string; status: string };

const demoAccounts: Account[] = [
  { _id: "demo_acc_1", accountNumber: "BA1000000001" },
  { _id: "demo_acc_2", accountNumber: "BA1000000002" },
];

const demoTransactions: Tx[] = [
  {
    _id: "demo_tx_1",
    type: "deposit",
    amount: 1000,
    description: "Initial deposit",
    status: "success",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 1).toISOString(),
  },
  {
    _id: "demo_tx_2",
    type: "withdraw",
    amount: 200,
    description: "ATM withdrawal",
    status: "success",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2).toISOString(),
  },
  {
    _id: "demo_tx_3",
    type: "deposit",
    amount: 600,
    description: "Salary credit",
    status: "success",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 4).toISOString(),
  },
  {
    _id: "demo_tx_4",
    type: "transfer",
    amount: 150,
    description: "Transfer to BA1000000099",
    status: "pending",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5).toISOString(),
  },
];

export default function TransactionsPage() {
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [transactions, setTransactions] = useState<Tx[]>([]);
  const [type, setType] = useState("deposit");
  const [accountId, setAccountId] = useState("");
  const [amount, setAmount] = useState("0");
  const [toAccountNumber, setToAccountNumber] = useState("");
  const [description, setDescription] = useState("");
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState("");

  function getTypeBadge(typeValue: string) {
    switch (typeValue) {
      case "deposit":
        return "bg-emerald-50 text-emerald-700 border-emerald-100";
      case "withdraw":
        return "bg-rose-50 text-rose-700 border-rose-100";
      case "transfer":
        return "bg-indigo-50 text-indigo-700 border-indigo-100";
      default:
        return "bg-slate-50 text-slate-700 border-slate-200";
    }
  }

  function getStatusBadge(status: string) {
    if (!status) return "bg-slate-50 text-slate-700 border-slate-200";
    if (status.toLowerCase() === "success") return "bg-emerald-50 text-emerald-700 border-emerald-100";
    if (status.toLowerCase() === "failed") return "bg-rose-50 text-rose-700 border-rose-100";
    return "bg-amber-50 text-amber-800 border-amber-100";
  }

  useEffect(() => {
    const loadAccounts = async () => {
      try {
        const res = await fetch("/api/accounts");
        const data = await res.json();
        if (!res.ok || !data.success) throw new Error(data.message || "Failed to load accounts.");
        setAccounts(data.data || []);
        if (data.data?.length) setAccountId((prev) => prev || data.data[0]._id);
      } catch {
        setAccounts(demoAccounts);
        setAccountId((prev) => prev || demoAccounts[0]._id);
      }
    };
    void loadAccounts();
  }, []);

  useEffect(() => {
    const loadTransactions = async () => {
      try {
        const res = await fetch(`/api/transactions?page=${page}&limit=10&query=${encodeURIComponent(query)}`);
        const data = await res.json();
        if (!res.ok || !data.success) throw new Error(data.message || "Failed to load transactions.");
        setTransactions(data.data?.items || []);
      } catch {
        const q = query.trim().toLowerCase();
        const filtered = demoTransactions.filter((t) => {
          if (!q) return true;
          const typeMatch = (t.type || "").toLowerCase().includes(q);
          const descMatch = (t.description || "").toLowerCase().includes(q);
          return typeMatch || descMatch;
        });
        const limit = 10;
        const start = (page - 1) * limit;
        setTransactions(filtered.slice(start, start + limit));
      }
    };
    void loadTransactions();
  }, [page, query]);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    try {
      const res = await fetch("/api/transactions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ accountId, type, amount: Number(amount), toAccountNumber, description }),
      });
      const body = await res.json();
      if (!res.ok || !body.success) throw new Error(body.message || "Failed to create transaction.");

      const refreshed = await fetch(`/api/transactions?page=${page}&limit=10&query=${encodeURIComponent(query)}`);
      const refreshedJson = await refreshed.json();
      if (refreshed.ok && refreshedJson.success) setTransactions(refreshedJson.data?.items || []);
    } catch {
      const q = query.trim().toLowerCase();
      const nextTx: Tx = {
        _id: `demo_tx_${Date.now()}`,
        type,
        amount: Number(amount),
        description:
          type === "transfer"
            ? description || `Transfer to ${toAccountNumber || "target"}`
            : description || (type === "deposit" ? "Deposit" : "Withdrawal"),
        status: "success",
        createdAt: new Date().toISOString(),
      };

      const matches =
        !q || nextTx.type.toLowerCase().includes(q) || (nextTx.description || "").toLowerCase().includes(q);
      setTransactions((prev) => {
        if (!matches) return prev;
        return [nextTx, ...prev].slice(0, 10);
      });
    }
  }

  return (
    <AppShell>
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <h2 className="mb-3 text-lg font-semibold">New Transaction</h2>
          <form className="space-y-3" onSubmit={onSubmit}>
            <Select value={accountId} onChange={(e) => setAccountId(e.target.value)}>
              {accounts.map((a) => (
                <option key={a._id} value={a._id}>
                  {a.accountNumber}
                </option>
              ))}
            </Select>
            <Select value={type} onChange={(e) => setType(e.target.value)}>
              <option value="deposit">Deposit</option>
              <option value="withdraw">Withdraw</option>
              <option value="transfer">Transfer</option>
            </Select>
            <Input type="number" min="1" value={amount} onChange={(e) => setAmount(e.target.value)} />
            {type === "transfer" && <Input placeholder="Target Account Number" value={toAccountNumber} onChange={(e) => setToAccountNumber(e.target.value)} />}
            <Textarea placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} />
            <Button type="submit">Submit</Button>
          </form>
        </Card>

        <Card>
          <h2 className="mb-3 text-lg font-semibold">History</h2>
          <Input placeholder="Search transaction type/description" value={query} onChange={(e) => setQuery(e.target.value)} />
          <div className="mt-3 space-y-2 text-sm">
            {transactions.map((t) => (
              <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3 hover:bg-slate-50" key={t._id}>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex flex-col gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium ${getTypeBadge(
                          t.type,
                        )}`}
                      >
                        {t.type}
                      </span>
                      <span className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium ${getStatusBadge(t.status)}`}>
                        {t.status || "pending"}
                      </span>
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900">{formatCurrency(t.amount)}</p>
                      <p className="text-sm text-slate-600">{t.description || "-"}</p>
                    </div>
                  </div>
                  <div className="shrink-0 text-right">
                    <p className="text-xs text-slate-500">{new Date(t.createdAt).toLocaleString()}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-3 flex gap-2">
            <Button variant="outline" onClick={() => setPage((p) => Math.max(1, p - 1))}>
              Prev
            </Button>
            <Button variant="outline" onClick={() => setPage((p) => p + 1)}>
              Next
            </Button>
          </div>
        </Card>
      </div>
    </AppShell>
  );
}
