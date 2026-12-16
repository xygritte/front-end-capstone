import { useState } from 'react'
import { ArrowRight, ChevronDown, Search, ShoppingBag, X } from 'lucide-react'
import { Logo, scrollToId } from './ui'
import { NAV } from '../data'

export default function Navbar({ onCategory, onSearch, homeBase = '' }) {
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState(() => new URLSearchParams(window.location.search).get('q') || '')
  const homeHref = (hash) => homeBase ? `${homeBase}${hash}` : hash

  const submitSearch = (event) => {
    event.preventDefault()
    const value = query.trim()
    if (onSearch) {
      onSearch(value)
      scrollToId('katalog')
    } else {
      window.location.assign(`/?q=${encodeURIComponent(value)}#katalog`)
    }
    setSearchOpen(false)
  }

  const selectCategory = (event, label) => {
    if (!homeBase && onCategory) {
      event.preventDefault()
      onCategory(label)
      scrollToId('katalog')
    }
  }

  return (
    <header className="sticky top-0 z-40 border-b border-ink bg-surface">
      <div className="relative flex h-[83px] items-center justify-between px-6 lg:px-12">
        <div className="flex items-center gap-10">
          <a href={homeHref('#beranda')} aria-label="Ken Konveksi"><Logo /></a>

          <nav className="hidden items-center gap-8 text-[13px] font-medium lg:flex">
            {NAV.map((item) =>
              item.menu ? (
                <div key={item.label} className="group relative">
                  <button type="button" className="flex cursor-pointer items-center gap-1 py-6">
                    {item.label} <ChevronDown size={12} className="text-muted" />
                  </button>
                  <ul className="invisible absolute left-0 top-full min-w-40 border border-ink bg-surface opacity-0 transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                    {item.menu.map((category) => (
                      <li key={category}>
                        <a
                          href={homeBase ? `/?kategori=${encodeURIComponent(category)}#katalog` : '#katalog'}
                          onClick={(event) => selectCategory(event, category)}
                          className="block px-4 py-2.5 hover:bg-paper"
                        >
                          {category}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                <a key={item.label} href={homeHref(item.href)} className="hover:text-muted">{item.label}</a>
              ),
            )}
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-label={searchOpen ? 'Tutup pencarian' : 'Buka pencarian'}
            aria-expanded={searchOpen}
            onClick={() => setSearchOpen((open) => !open)}
            className="grid h-10 w-10 place-items-center rounded-full border border-ink transition hover:bg-paper"
          >
            {searchOpen ? <X size={15} /> : <Search size={15} />}
          </button>
          <a href={homeHref('#simulasi')} aria-label="Buka simulasi pesanan" className="grid h-10 w-10 place-items-center rounded-full border border-ink transition hover:bg-paper">
            <ShoppingBag size={15} />
          </a>
          <a href={homeHref('#simulasi')} className="hidden items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-[12px] font-semibold text-surface transition hover:bg-black sm:inline-flex">
            Pesan Sekarang <ArrowRight size={14} />
          </a>
        </div>

        {searchOpen && (
          <form onSubmit={submitSearch} className="absolute right-6 top-full z-50 flex w-[min(360px,calc(100vw-3rem))] items-center gap-2 border border-ink bg-surface p-3 shadow-[4px_4px_0_0_#222] lg:right-12">
            <Search size={14} className="shrink-0 text-muted" />
            <input
              autoFocus
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Cari produk atau bahan..."
              aria-label="Cari produk atau bahan"
              className="min-w-0 flex-1 bg-transparent text-[12px] outline-none placeholder:text-subtle"
            />
            <button type="submit" className="bg-ink px-3 py-2 text-[10px] font-semibold text-surface transition hover:bg-black">
              Cari
            </button>
          </form>
        )}
      </div>
    </header>
  )
}
