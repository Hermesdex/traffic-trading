'use client';
import { useStore } from "@/store/useStore";

export default function AdminWithdrawals() {
  const withdrawals = useStore((s) => s.withdrawals);
  const updateWithdrawalStatus = useStore((s) => s.updateWithdrawalStatus);

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Withdraw Control</h1>
      <div className="rounded-2xl border border-border bg-card overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-background text-muted">
            <tr>
              <th className="px-3 py-2 text-left">User</th>
              <th className="px-3 py-2 text-left">Metode</th>
              <th className="px-3 py-2 text-left">Akun</th>
              <th className="px-3 py-2 text-left">Amount</th>
              <th className="px-3 py-2 text-left">Status</th>
              <th className="px-3 py-2 text-left">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {withdrawals.map((w) => (
              <tr key={w.id} className="border-t border-border">
                <td className="px-3 py-2">{w.userName}</td>
                <td className="px-3 py-2">{w.method}</td>
                <td className="px-3 py-2">{w.accountName} · {w.accountNumber}</td>
                <td className="px-3 py-2">${w.amount}</td>
                <td className="px-3 py-2 capitalize">{w.status}</td>
                <td className="px-3 py-2">
                  {w.status === "pending" && (
                    <div className="flex gap-2">
                      <button onClick={() => updateWithdrawalStatus(w.id, "success")} className="rounded-lg bg-emerald-500 px-2 py-1 text-xs text-black">Success</button>
                      <button onClick={() => updateWithdrawalStatus(w.id, "rejected")} className="rounded-lg bg-red-500 px-2 py-1 text-xs text-black">Rejected</button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
            {withdrawals.length === 0 && (
              <tr><td className="px-3 py-4 text-muted" colSpan={6}>Belum ada withdraw.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
