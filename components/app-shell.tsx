"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogoutButton } from "@/components/logout-button";
import {
  BadgeHelp,
  Building2,
  CreditCard,
  FileBarChart2,
  HandCoins,
  LayoutDashboard,
  Receipt,
  Settings,
  Users,
  WalletCards,
} from "lucide-react";

type NavItem = {
  href: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  match?: "exact" | "prefix";
};

const navSections: Array<{ title: string; items: NavItem[] }> = [
  {
    title: "Overview",
    items: [
      { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard, match: "exact" },
      { href: "/accounts", label: "Accounts", icon: WalletCards, match: "prefix" },
      { href: "/transactions", label: "Transactions", icon: Receipt, match: "prefix" },
      { href: "/payments", label: "Payments", icon: HandCoins, match: "prefix" },
    ],
  },
  {
    title: "Customers",
    items: [
      { href: "/customers", label: "Customers", icon: Users, match: "prefix" },
      { href: "/cards", label: "Cards", icon: CreditCard, match: "prefix" },
      { href: "/loans", label: "Loans", icon: Building2, match: "prefix" },
    ],
  },
  {
    title: "Insights",
    items: [
      { href: "/reports", label: "Reports", icon: FileBarChart2, match: "prefix" },
      { href: "/admin", label: "Admin", icon: Settings, match: "prefix" },
    ],
  },
  {
    title: "Support",
    items: [
      { href: "/support", label: "Support", icon: BadgeHelp, match: "prefix" },
      { href: "/settings", label: "Settings", icon: Settings, match: "prefix" },
    ],
  },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  function isActive(item: NavItem) {
    const match = item.match ?? "prefix";
    if (match === "exact") return pathname === item.href;
    if (item.href === "/") return pathname === "/";
    return pathname === item.href || pathname.startsWith(`${item.href}/`);
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="flex min-h-screen">
        <aside className="hidden w-72 shrink-0 border-r border-slate-200/70 bg-white md:block">
          <div className="flex h-full flex-col">
            <div className="border-b border-slate-200/70 px-5 py-5">
              <div className="flex items-center justify-between gap-3">
                <div className="flex flex-col leading-tight">
                  <span className="text-lg font-semibold tracking-tight text-slate-900">eBank</span>
                  <span className="text-xs text-slate-600">Secure accounts • Fast transactions</span>
                </div>
              </div>
            </div>

            <nav className="flex-1 space-y-6 px-3 py-4">
              {navSections.map((section) => (
                <div key={section.title}>
                  <p className="px-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                    {section.title}
                  </p>
                  <div className="mt-2 space-y-1">
                    {section.items.map((item) => {
                      const active = isActive(item);
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          className={[
                            "group flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition-colors",
                            active
                              ? "bg-slate-100 text-slate-900"
                              : "text-slate-600 hover:bg-slate-50 hover:text-slate-900",
                          ].join(" ")}
                        >
                          <Icon
                            className={[
                              "h-4 w-4",
                              active ? "text-indigo-600" : "text-slate-400 group-hover:text-slate-600",
                            ].join(" ")}
                          />
                          <span>{item.label}</span>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              ))}
            </nav>

            <div className="border-t border-slate-200/70 p-4">
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-slate-900">Session</p>
                  <p className="truncate text-xs text-slate-600">You’re signed in</p>
                </div>
                <LogoutButton />
              </div>
            </div>
          </div>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-10 border-b border-slate-200/70 bg-white/80 backdrop-blur md:hidden">
            <div className="mx-auto w-full max-w-6xl px-4 py-4">
              <div className="flex items-center justify-between gap-3">
                <div className="flex flex-col leading-tight">
                  <span className="text-base font-semibold tracking-tight text-slate-900">eBank</span>
                  <span className="text-xs text-slate-600">Secure accounts</span>
                </div>
                <LogoutButton />
              </div>

              <div className="-mx-1 mt-3 overflow-x-auto">
                <div className="flex min-w-max items-center gap-2 px-1 text-sm">
                  {navSections.flatMap((s) => s.items).map((item) => {
                    const active = isActive(item);
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        className={[
                          "whitespace-nowrap rounded-full border px-3 py-1.5 text-xs font-medium transition-colors",
                          active
                            ? "border-indigo-100 bg-indigo-50 text-indigo-800"
                            : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50",
                        ].join(" ")}
                      >
                        {item.label}
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
          </header>

          <main className="mx-auto w-full max-w-6xl flex-1 p-4">{children}</main>
        </div>
      </div>
    </div>
  );
}
