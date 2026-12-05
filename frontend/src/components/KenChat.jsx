import { useEffect, useRef, useState } from 'react'
import { Send, X } from 'lucide-react'
import { Logo } from './ui'
import { FAQS } from '../data'

// Asisten sederhana: menjawab dari data FAQ/katalog (belum terhubung ke backend).
const TOPICS = [
  { q: 'Bahan PDH yang awet?', a: 'American Drill — tebal & kuat. Cocok untuk PDH/PDL dan seragam lapangan.' },
  ...FAQS.filter((f) => ['Berapa minimal order?', 'Berapa lama proses produksinya?', 'Bagaimana sistem pembayarannya?'].includes(f.q)),
]

export default function KenChat() {
  const [open, setOpen] = useState(false)
  const [msgs, setMsgs] = useState([{ from: 'ken', text: 'Halo, aku Ken. Pilih pertanyaan di bawah — aku jawab dari data katalog.' }])
  const end = useRef(null)

  useEffect(() => {
    const show = () => setOpen(true)
    window.addEventListener('ken:open', show)
    return () => window.removeEventListener('ken:open', show)
  }, [])
  useEffect(() => { end.current?.scrollIntoView({ block: 'nearest' }) }, [msgs, open])

  const ask = (t) => setMsgs((m) => [...m, { from: 'me', text: t.q }, { from: 'ken', text: t.a }])

  return (
    <>
      {open && (
        <section aria-label="Tanya Ken" className="fixed bottom-24 right-6 z-50 flex max-h-[70vh] w-[340px] max-w-[calc(100vw-3rem)] flex-col border border-ink bg-surface shadow-[6px_6px_0_0_#222]">
          <header className="flex items-center justify-between bg-night px-4 py-3 text-white">
            <span className="flex items-center gap-2 text-[12px] font-bold"><Logo size={26} /> Tanya Ken</span>
            <button aria-label="Tutup" onClick={() => setOpen(false)} className="cursor-pointer"><X size={15} /></button>
          </header>
          <div className="flex-1 space-y-3 overflow-y-auto p-4">
            {msgs.map((m, i) => (
              <p key={i} className={`w-fit max-w-[85%] px-3 py-2 text-[12px] leading-relaxed ${m.from === 'me' ? 'ml-auto bg-ink text-surface' : 'bg-paper'}`}>{m.text}</p>
            ))}
            <div ref={end} />
          </div>
          <div className="flex flex-wrap gap-2 border-t border-rule p-3">
            {TOPICS.map((t) => (
              <button key={t.q} onClick={() => ask(t)} className="flex cursor-pointer items-center gap-1.5 border border-ink px-2.5 py-1.5 text-[11px] transition hover:bg-ink hover:text-surface">
                <Send size={10} /> {t.q}
              </button>
            ))}
          </div>
        </section>
      )}

      <button onClick={() => setOpen((o) => !o)} aria-expanded={open}
        className="fixed bottom-6 right-6 z-50 flex cursor-pointer items-center gap-3 rounded-full bg-night py-1.5 pl-1.5 pr-5 text-[12px] font-semibold text-white shadow-2xl transition hover:-translate-y-0.5">
        <Logo size={36} /> Tanya Ken
      </button>
    </>
  )
}
