'use client';
import { useState } from "react";
import Link from "next/link";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !password) {
      setError("Semua field wajib diisi.");
      return;
    }
    setError("");
    window.location.href = "/login";
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <form onSubmit={handleSubmit} className="w-full max-w-sm rounded-2xl border border-border bg-card p-6">
        <h1 className="text-xl font-semibold text-foreground">Daftar</h1>
        <p className="text-sm text-muted mt-1">Buat akun Traffic Trading</p>

        <div className="mt-4 space-y-3">
          <div>
            <label className="block text-xs text-muted">Nama</label>
            <input className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground outline-none focus:border-accent" value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div>
            <label className="block text-xs text-muted">Email</label>
            <input className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground outline-none focus:border-accent" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div>
            <label className="block text-xs text-muted">Password</label>
            <input type="password" className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground outline-none focus:border-accent" value={password} onChange={(e) => setPassword(e.target.value)} />
          </div>
          {error && <p className="text-xs text-red-400">{error}</p>}
          <button type="submit" className="w-full rounded-lg bg-accent text-background py-2 text-sm font-medium">Daftar</button>
          <p className="text-center text-xs text-muted">
            Sudah punya akun? <Link href="/login" className="text-accent">Masuk</Link>
          </p>
        </div>
      </form>
    </div>
  );
}
