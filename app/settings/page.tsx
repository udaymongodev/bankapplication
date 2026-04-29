"use client";

import { AppShell } from "@/components/app-shell";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function SettingsPage() {
  return (
    <AppShell>
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <h2 className="mb-1 text-lg font-semibold text-slate-900">Settings</h2>
          <p className="text-sm text-slate-600">Profile, security, and preferences.</p>

          <div className="mt-4 space-y-2 text-sm">
            {[
              { title: "Profile", desc: "Update name, email and personal details." },
              { title: "Security", desc: "Change password and review sessions." },
              { title: "Notifications", desc: "Email/SMS alerts for transactions and logins." },
            ].map((x) => (
              <div key={x.title} className="rounded-2xl border border-slate-200 bg-white px-4 py-3 hover:bg-slate-50">
                <p className="font-medium text-slate-900">{x.title}</p>
                <p className="text-xs text-slate-600">{x.desc}</p>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <h2 className="mb-1 text-lg font-semibold text-slate-900">Danger zone</h2>
          <p className="text-sm text-slate-600">High-impact actions (disabled in demo).</p>

          <div className="mt-4 space-y-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-4">
              <p className="font-medium text-slate-900">Close account</p>
              <p className="mt-1 text-xs text-slate-600">Permanently close your account after verification.</p>
              <div className="mt-3">
                <Button disabled variant="destructive">
                  Close account
                </Button>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </AppShell>
  );
}

