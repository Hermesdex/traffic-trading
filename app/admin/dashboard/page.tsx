'use client';
import { useStore } from "@/store/useStore";

export default function AdminDashboard() {
  const deposits = useStore((s) => s.deposits);
  const withdrawals = useStore((s) => s.withdrawals);
  const kycs = useStore((s) => s.kycs);
  const users = useStore((s) => s.users);
  const pendings = deposits.filter((d) => d.status === "pending").length + withdrawals.filter((w) => w.status === "pending").length + kycs.filter((k) => k.status === "pending").length;

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Admin Dashboard</h1>
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-border bg-card p-4">
          <p className="text-xs text-muted">Users</p>
          <p className="text-2xl font-semibold">{users.length}</p>
        </div>
        <div className="rounded-2xl border border-border bg-card p-4">
          <p className="text-xs text-muted">Pending Deposit</p>
          <p className="text-2xl font-semibold">{deposits.filter((d) => d.status === "pending").length}</p>
        </div>
        <div className="rounded-2xl border border-border bg-card p-4">
          <p className="text-xs text-muted">Pending Withdraw</p>
          <p className="text-2xl font-semibold">{withdrawals.filter((w) => w.status === "pending").length}</p>
        </div>
        <div className="rounded-2xl border border-border bg-card p-4">
          <p className="text-xs text-muted">Pending KYC</p>
          <p className="text-2xl font-semibold">{kycs.filter((k) => k.status === "pending").length}</p>
        </div>
      </div>
      <div className="rounded-2xl border border-border bg-card p-4">
        <p className="text-xs text-muted">Menunggu Approval</p>
        <p className="text-4xl font-semibold">{pendings}</p>
      </div>
    </div>
  );
}
