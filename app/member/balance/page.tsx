'use client';
import { useStore } from "@/store/useStore";

export default function BalancePage() {
  const user = useStore((s) => s.currentUser);
  const deposits = useStore((s) => s.deposits).filter((d) => d.userId === user?.id);
  const withdrawals = useStore((s) => s.withdrawals).filter((w) => w.userId === user?.id);

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Balance</h1>
      <div className="rounded-2xl border border-border bg-card p-6">
        <p className="text-xs text-muted">Saldo Aktif</p>
        <p className="text-4xl font-semibold">${user?.balance?.toLocaleString() ?? 0}</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-border bg-card p-4">
          <p className="text-xs text-muted mb-2">Deposit</p>
          <ul className="space-y-2 text-sm">
            {deposits.map((d) => (
              <li key={d.id} className="flex items-center justify-between">
                <span>{d.method} · {new Date(d.createdAt).toLocaleString()}</span>
                <span className="font-medium">+${d.amount}</span>
              </li>
            ))}
            {deposits.length === 0 && <li className="text-muted">Belum ada</li>}
          </ul>
        </div>
        <div className="rounded-2xl border border-border bg-card p-4">
          <p className="text-xs text-muted mb-2">Withdraw</p>
          <ul className="space-y-2 text-sm">
            {withdrawals.map((w) => (
              <li key={w.id} className="flex items-center justify-between">
                <span>{w.method} · {new Date(w.createdAt).toLocaleString()}</span>
                <span className="font-medium">-${w.amount}</span>
              </li>
            ))}
            {withdrawals.length === 0 && <li className="text-muted">Belum ada</li>}
          </ul>
        </div>
      </div>
    </div>
  );
}
