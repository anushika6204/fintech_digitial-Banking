export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <nav className="flex justify-between border-b border-slate-800 px-6 py-4">
        <strong>FinCore</strong>
        <span className="rounded-full bg-amber-400 px-3 py-1 text-sm font-bold text-slate-950">SIMULATION</span>
      </nav>
      <div className="mx-auto max-w-6xl px-6 py-10">
        <h1 className="text-3xl font-bold">Financial operations dashboard</h1>
        <p className="mt-2 text-slate-400">Synthetic balances and sandbox payment activity only.</p>
        <section className="mt-8 grid gap-4 md:grid-cols-3">
          <article className="rounded-xl border border-slate-800 bg-slate-900 p-5">
            <p className="text-sm text-slate-400">Simulated balance</p>
            <p className="mt-2 text-2xl font-semibold">$12,450.00</p>
          </article>
          <article className="rounded-xl border border-slate-800 bg-slate-900 p-5">
            <p className="text-sm text-slate-400">Transfers today</p>
            <p className="mt-2 text-2xl font-semibold">8</p>
          </article>
          <article className="rounded-xl border border-slate-800 bg-slate-900 p-5">
            <p className="text-sm text-slate-400">Open disputes</p>
            <p className="mt-2 text-2xl font-semibold">2</p>
          </article>
        </section>
        <section className="mt-8 grid gap-6 md:grid-cols-[2fr_1fr]">
          <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
            <h2 className="text-lg font-semibold">Recent activity</h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex justify-between border-b border-slate-800 pb-3"><span>Transfer to Test Beneficiary</span><b>-$250.00</b></li>
              <li className="flex justify-between border-b border-slate-800 pb-3"><span>Sandbox payment settlement</span><b>+$1,000.00</b></li>
              <li className="flex justify-between"><span>Dispute opened</span><b className="text-amber-300">UNDER REVIEW</b></li>
            </ul>
          </div>
          <aside className="rounded-xl border border-slate-800 bg-slate-900 p-6">
            <h2 className="text-lg font-semibold">Quick actions</h2>
            <div className="mt-4 grid gap-3">
              <button className="rounded-lg bg-emerald-400 px-4 py-3 font-semibold text-slate-950">New transfer</button>
              <button className="rounded-lg border border-slate-700 px-4 py-3">View statement</button>
            </div>
          </aside>
        </section>
      </div>
    </main>
  );
}
