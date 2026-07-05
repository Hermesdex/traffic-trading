'use client';
import { useState } from "react";
import { useStore } from "@/store/useStore";

export default function WithdrawPage() {
  const user = useStore((s) => s.currentUser);
  const addWithdrawal = useStore((s) => s.addWithdrawal);
  const updateUserBalance = useStore((s) => s.updateUserBalance);
  const [amount, setAmount] = useState("");
  const [method, setMethod] = useState("Bank");
  const [accountName, setAccountName] = useState("");
  const [accountNumber, setAccountNumber] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const amt = Number(amount);
    if (!amt || amt <= 0) return;
    if (amt > (user?.balance ?? 0)) {
      alert("Balance tidak cukup.");
      return;
    }
    addWithdrawal({
      id: `w-${Date.now()}`,
      userId: user?.id ?? "u1",
      userName: user?.name ?? "Member",
      amount: amt,
      method,
      accountName,
      accountNumber,
      status: "pending",
      createdAt: new Date().toISOString(),
    });
    updateUserBalance(user?.id ?? "u1", -amt);
    alert("Withdraw dikirim untuk verifikasi admin.");
    setAmount("");
    setAccountName("");
    setAccountNumber("");
  };

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Withdraw</h1>
      <form onSubmit={submit} className="max-w-xl rounded-2xl border border-border bg-card p-4 space-y-3">
        <div>
          <label className="block text-xs text-muted">Jumlah ($)</label>
          <input className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground outline-none focus:border-accent" value={amount} onChange={(e) => setAmount(e.target.value)} />
        </div>
        <div>
          <label className="block text-xs text-muted">Metode</label>
          <select className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground outline-none focus:border-accent" value={method} onChange={(e) => setMethod(e.target.value)}>
            <option>Bank</option>
            <option>E-Wallet</option>
            <option>Crypto</option>
          </select>
        </div>
        <div>
          <label className="block text-xs text-muted">Nama Akun</label>
          <input className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground outline-none focus:border-accent" value={accountName} onChange={(e) => setAccountName(e.target.value)} />
        </div>
        <div>
          <label className="block text-xs text-muted">Nomor Akun</label>
          <input className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground outline-none focus:border-accent" value={accountNumber} onChange={(e) => setAccountNumber(e.target.value)} />
        </div>
        <button type="submit" className="w-full rounded-lg bg-accent text-background py-2 text-sm font-medium">Kirim Withdraw</button>
      </form>
    </div>
  );
}
