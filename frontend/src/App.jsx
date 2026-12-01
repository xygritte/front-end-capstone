function App() {
  return (
    <main className="min-h-screen grid place-items-center px-6">
      <div className="max-w-xl text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1 text-xs font-semibold text-muted">
          <span className="rounded bg-brand-soft px-1.5 py-0.5 text-[10px] font-bold text-brand">
            SETUP
          </span>
          React + Vite + Tailwind CSS
        </span>

        <h1 className="mt-6 text-5xl font-extrabold leading-tight tracking-tight">
          Produksi Kaos &amp; Seragam <span className="text-brand">Custom</span>
        </h1>

        <p className="mt-4 text-muted">
          Proyek awal sudah jalan. Tailwind aktif dan design token dari desain
          sudah terpasang.
        </p>

        <button className="mt-8 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand/30 transition hover:bg-brand-light">
          Mulai Pre-Order
        </button>
      </div>
    </main>
  )
}

export default App
