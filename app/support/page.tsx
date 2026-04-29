"use client";

import { AppShell } from "@/components/app-shell";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { FormEvent, useState } from "react";

export default function SupportPage() {
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    setSubject("");
    setMessage("");
  }

  return (
    <AppShell>
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <h2 className="mb-1 text-lg font-semibold text-slate-900">Support</h2>
          <p className="text-sm text-slate-600">Create a ticket (demo UI placeholder).</p>

          <form className="mt-4 space-y-3" onSubmit={onSubmit}>
            <Input placeholder="Subject" value={subject} onChange={(e) => setSubject(e.target.value)} />
            <Textarea placeholder="Describe the issue" value={message} onChange={(e) => setMessage(e.target.value)} />
            <Button type="submit">Submit</Button>
          </form>
        </Card>

        <Card>
          <h2 className="mb-1 text-lg font-semibold text-slate-900">Quick Help</h2>
          <p className="text-sm text-slate-600">Common topics.</p>

          <div className="mt-4 space-y-2 text-sm">
            {[
              { q: "I can’t login", a: "Check your email/password, then try again. If it persists, reset password." },
              { q: "My transfer is pending", a: "Transfers may take time for processing. Verify beneficiary details." },
              { q: "Card is blocked", a: "Try unfreezing in Cards. If blocked, contact support for verification." },
            ].map((x) => (
              <div key={x.q} className="rounded-2xl border border-slate-200 bg-white px-4 py-3">
                <p className="font-medium text-slate-900">{x.q}</p>
                <p className="mt-1 text-xs text-slate-600">{x.a}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </AppShell>
  );
}

