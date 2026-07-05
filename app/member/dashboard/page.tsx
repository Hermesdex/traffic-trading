'use client';
import { useStore } from "@/store/useStore";

export default function MemberDashboard() {
  const user = useStore((s) => s.currentUser);
  const deposits = useStore((s) => s.deposits).filter((d) => d.userId === user?.id);
  const withdrawals = useStore((s) => s.withdrawals).filter((w) => w.userId === user?.id);

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Dashboard</h1>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-2xl border border-border bg-card p-4">
          <p className="text-xs text-muted">Balance</p>
          <p className="text-2xl font-semibold">${user?.balance?.toLocaleString() ?? 0}</p>
        </div>
        <div className="rounded-2xl border border-border bg-card p-4">
          <p className="text-xs text-muted">Deposit Terakhir</p>
          <p className="text-2xl font-semibold">{deposits[0] ? `$${deposits[0].amount}` : "-"}</p>
        </div>
        <div className="rounded-2xl border border-border bg-card p-4">
          <p className="text-xs text-muted">Withdraw Terakhir</p>
          <p className="text-2xl font-semibold">{withdrawals[0] ? `$${withdrawals[0].amount}` : "-"}</p>
        </div>
      </div>
    </div>
  );
}
