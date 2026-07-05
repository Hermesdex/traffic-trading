'use client';
import { useStore } from "@/store/useStore";

export default function AdminDeposits() {
  const deposits = useStore((s) => s.deposits);
  const updateDepositStatus = useStore((s) => s.updateDepositStatus);
  const updateUserBalance = useStore((s) => s.updateUserBalance);

  const approve = (id: string) => {
    const d = deposits.find((x) => x.id === id);
    if (!d) return;
    updateDepositStatus(id, "success");
    updateUserBalance(d.userId, d.amount);
  };

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Deposit Control</h1>
      <div className="rounded-2xl border border-border bg-card overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-background text-muted">
            <tr>
              <th className="px-3 py-2 text-left">User</th>
              <th className="px-3 py-2 text-left">Metode</th>
              <th className="px-3 py-2 text-left">Amount</th>
              <th className="px-3 py-2 text-left">Status</th>
              <th className="px-3 py-2 text-left">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {deposits.map((d) => (
              <tr key={d.id} className="border-t border-border">
                <td className="px-3 py-2">{d.userName}</td>
                <td className="px-3 py-2">{d.method}</td>
                <td className="px-3 py-2">${d.amount}</td>
                <td className="px-3 py-2 capitalize">{d.status}</td>
                <td className="px-3 py-2">
                  {d.status === "pending" && (
                    <div className="flex gap-2">
                      <button onClick={() => approve(d.id)} className="rounded-lg bg-emerald-500 px-2 py-1 text-xs text-black">Success</button>
                      <button onClick={() => updateDepositStatus(d.id, "rejected")} className="rounded-lg bg-red-500 px-2 py-1 text-xs text-black">Rejected</button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
            {deposits.length === 0 && (
              <tr><td className="px-3 py-4 text-muted" colSpan={5}>Belum ada deposit.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
