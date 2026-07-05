'use client';
import { useStore } from "@/store/useStore";

export default function AdminUsers() {
  const users = useStore((s) => s.users).filter((u) => u.role === "member");

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Users</h1>
      <div className="rounded-2xl border border-border bg-card overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-background text-muted">
            <tr>
              <th className="px-3 py-2 text-left">Name</th>
              <th className="px-3 py-2 text-left">Email</th>
              <th className="px-3 py-2 text-left">Balance</th>
              <th className="px-3 py-2 text-left">KYC</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id} className="border-t border-border">
                <td className="px-3 py-2">{u.name}</td>
                <td className="px-3 py-2">{u.email}</td>
                <td className="px-3 py-2">${u.balance.toLocaleString()}</td>
                <td className="px-3 py-2 capitalize">{u.kycStatus}</td>
              </tr>
            ))}
            {users.length === 0 && (
              <tr><td className="px-3 py-4 text-muted" colSpan={4}>Belum ada user.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
