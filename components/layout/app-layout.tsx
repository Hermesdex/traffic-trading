'use client';
import Link from "next/link";
import { useStore } from "@/store/useStore";

export default function AppLayout({ children, role }: { children: React.ReactNode; role: "member" | "admin" }) {
  const setUser = useStore((s) => s.setUser);
  const links =
    role === "admin"
      ? [
          { href: "/admin/dashboard", label: "Dashboard" },
          { href: "/admin/deposits", label: "Deposit" },
          { href: "/admin/withdrawals", label: "Withdraw" },
          { href: "/admin/kyc", label: "KYC" },
          { href: "/admin/users", label: "Users" },
        ]
      : [
          { href: "/member/dashboard", label: "Dashboard" },
          { href: "/member/balance", label: "Balance" },
          { href: "/member/deposit", label: "Deposit" },
          { href: "/member/withdraw", label: "Withdraw" },
        ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border px-4 py-3 flex items-center justify-between">
        <Link href={role === "admin" ? "/admin/dashboard" : "/member/dashboard"} className="font-semibold">Traffic Trading</Link>
        <div className="flex items-center gap-3">
          <span className="text-xs text-muted">{role}</span>
          <button className="rounded-lg border border-border px-3 py-1.5 text-xs hover:bg-card" onClick={() => { setUser(null); window.location.href = "/login"; }}>Logout</button>
        </div>
      </header>
      <div className="mx-auto max-w-6xl grid grid-cols-1 md:grid-cols-[220px_1fr] gap-4 p-4">
        <aside className="rounded-2xl border border-border bg-card p-3">
          <nav className="space-y-1">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className="block rounded-xl px-3 py-2 text-sm hover:bg-background">{l.label}</Link>
            ))}
          </nav>
        </aside>
        <main className="min-h-[60vh]">{children}</main>
      </div>
    </div>
  );
}
