'use client';
import { useState } from "react";
import Link from "next/link";
import { useStore } from "@/store/useStore";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"member" | "admin">("member");
  const [error, setError] = useState("");
  const setUser = useStore((s) => s.setUser);
  const users = useStore((s) => s.users);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const found = users.find((u) => u.email === email && u.role === role);
    if (!found) {
      setError("Email tidak ditemukan atau role salah.");
      return;
    }
    setError("");
    setUser(found);
    window.location.href = role === "admin" ? "/admin/dashboard" : "/member/dashboard";
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <form onSubmit={handleSubmit} className="w-full max-w-sm rounded-2xl border border-border bg-card p-6">
        <h1 className="text-xl font-semibold text-foreground">Masuk</h1>
        <p className="text-sm text-muted mt-1">Traffic Trading</p>

        <div className="mt-4 space-y-3">
          <div>
            <label className="block text-xs text-muted">Email</label>
            <input className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground outline-none focus:border-accent" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div>
            <label className="block text-xs text-muted">Password</label>
            <input type="password" className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground outline-none focus:border-accent" value={password} onChange={(e) => setPassword(e.target.value)} />
          </div>
          <div>
            <label className="block text-xs text-muted">Login sebagai</label>
            <select className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground outline-none focus:border-accent" value={role} onChange={(e) => setRole(e.target.value as any)}>
              <option value="member">Member</option>
              <option value="admin">Admin</option>
            </select>
          </div>
          {error && <p className="text-xs text-red-400">{error}</p>}
          <button type="submit" className="w-full rounded-lg bg-accent text-background py-2 text-sm font-medium">Masuk</button>
          <p className="text-center text-xs text-muted">
            Belum punya akun? <Link href="/register" className="text-accent">Daftar</Link>
          </p>
        </div>
      </form>
    </div>
  );
}
