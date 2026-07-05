'use client';
import { useStore } from "@/store/useStore";

export default function AdminKyc() {
  const kycs = useStore((s) => s.kycs);
  const updateKycStatus = useStore((s) => s.updateKycStatus);

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">KYC Control</h1>
      <div className="rounded-2xl border border-border bg-card overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-background text-muted">
            <tr>
              <th className="px-3 py-2 text-left">User</th>
              <th className="px-3 py-2 text-left">Nama Lengkap</th>
              <th className="px-3 py-2 text-left">ID Number</th>
              <th className="px-3 py-2 text-left">Status</th>
              <th className="px-3 py-2 text-left">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {kycs.map((k) => (
              <tr key={k.id} className="border-t border-border">
                <td className="px-3 py-2">{k.userName}</td>
                <td className="px-3 py-2">{k.fullName}</td>
                <td className="px-3 py-2">{k.idNumber}</td>
                <td className="px-3 py-2 capitalize">{k.status}</td>
                <td className="px-3 py-2">
                  {k.status === "pending" && (
                    <div className="flex gap-2">
                      <button onClick={() => updateKycStatus(k.id, "success")} className="rounded-lg bg-emerald-500 px-2 py-1 text-xs text-black">Success</button>
                      <button onClick={() => updateKycStatus(k.id, "rejected")} className="rounded-lg bg-red-500 px-2 py-1 text-xs text-black">Rejected</button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
            {kycs.length === 0 && (
              <tr><td className="px-3 py-4 text-muted" colSpan={5}>Belum ada KYC.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
