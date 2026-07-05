'use client';
import { useState } from "react";
import { useStore } from "@/store/useStore";

export default function DepositPage() {
  const user = useStore((s) => s.currentUser);
  const addDeposit = useStore((s) => s.addDeposit);
  const [amount, setAmount] = useState("");
  const [method, setMethod] = useState("Bank Transfer");
  const [proof, setProof] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount) return;
    addDeposit({
      id: `d-${Date.now()}`,
      userId: user?.id ?? "u1",
      userName: user?.name ?? "Member",
      amount: Number(amount),
      method,
      proofUrl: proof || undefined,
      status: "pending",
      createdAt: new Date().toISOString(),
    });
    alert("Deposit dikirim untuk verifikasi admin.");
    setAmount("");
    setProof("");
  };

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Deposit</h1>
      <form onSubmit={submit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-border bg-card p-4 space-y-3">
          <div>
            <label className="block text-xs text-muted">Jumlah ($)</label>
            <input className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground outline-none focus:border-accent" value={amount} onChange={(e) => setAmount(e.target.value)} />
          </div>
          <div>
            <label className="block text-xs text-muted">Metode</label>
            <select className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground outline-none focus:border-accent" value={method} onChange={(e) => setMethod(e.target.value)}>
              <option>Bank Transfer</option>
              <option>E-Wallet</option>
              <option>Crypto</option>
            </select>
          </div>
          <div>
            <label className="block text-xs text-muted">Bukti Transfer (opsional)</label>
            <input className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground outline-none focus:border-accent" value={proof} onChange={(e) => setProof(e.target.value)} placeholder="URL bukti" />
          </div>
          <button type="submit" className="w-full rounded-lg bg-accent text-background py-2 text-sm font-medium">Kirim Deposit</button>
        </div>
        <div className="rounded-2xl border border-border bg-card p-4">
          <p className="text-xs text-muted">Info</p>
          <p className="text-sm mt-1">Deposit akan diverifikasi admin sebelum masuk ke balance.</p>
        </div>
      </form>
    </div>
  );
}
