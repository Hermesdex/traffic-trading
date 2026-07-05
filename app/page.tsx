import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <header className="px-6 py-4 flex items-center justify-between border-b border-border">
        <div className="font-semibold">Traffic Trading</div>
        <div className="flex gap-3">
          <Link href="/login" className="rounded-lg border border-border px-3 py-1.5 text-sm">Masuk</Link>
          <Link href="/register" className="rounded-lg bg-accent text-background px-3 py-1.5 text-sm">Daftar</Link>
        </div>
      </header>
      <main className="flex-1 flex flex-col items-center justify-center gap-4 px-6 text-center">
        <h1 className="text-3xl font-semibold">Traffic Trading</h1>
        <p className="text-muted max-w-md">Platform trading dengan balance, deposit, withdraw, dan kontrol admin untuk deposit / withdraw / KYC.</p>
      </main>
    </div>
  );
}
