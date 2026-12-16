import { useMemo, useState } from 'react'
import { ArrowRight, Search, X } from 'lucide-react'
import { Container, Doodle, Eyebrow, Heading } from './ui'
import { useCatalog } from '../context/CatalogContext'
import { priceLabel } from '../lib/estimate'

export default function Catalog({ category, onCategory, searchQuery = '', onSearch }) {
  const { products, categoryCounts, loading, usingFallback } = useCatalog()
  const [sortBy, setSortBy] = useState('featured')

  const items = useMemo(() => {
    const query = searchQuery.trim().toLocaleLowerCase('id')
    return products.filter((product) => {
      const matchesCategory = category === 'Semua' || product.cat === category
      if (!matchesCategory) return false
      if (!query) return true

      const searchable = [
        product.name,
        product.slug,
        product.category,
        product.cat,
        product.description,
        ...product.materials.map((material) => material.name),
        ...product.materials.map((material) => material.code),
      ].join(' ').toLocaleLowerCase('id')

      return searchable.includes(query)
    })
  }, [products, category, searchQuery])

  const sortedItems = useMemo(() => {
    return [...items].sort((a, b) => {
      const aPrice = a.price?.[0] ?? Number.POSITIVE_INFINITY
      const bPrice = b.price?.[0] ?? Number.POSITIVE_INFINITY

      if (sortBy === 'name') return a.name.localeCompare(b.name, 'id')
      if (sortBy === 'price-asc' || sortBy === 'price-desc') {
        const aHasPrice = Number.isFinite(aPrice)
        const bHasPrice = Number.isFinite(bPrice)
        if (aHasPrice !== bHasPrice) return aHasPrice ? -1 : 1
        const difference = sortBy === 'price-asc' ? aPrice - bPrice : bPrice - aPrice
        return difference || a.name.localeCompare(b.name, 'id')
      }

      return Number(Boolean(b.is_featured)) - Number(Boolean(a.is_featured)) || a.name.localeCompare(b.name, 'id')
    })
  }, [items, sortBy])

  return (
    <section id="katalog" className="relative scroll-mt-24 border-b border-ink py-24">
      <Doodle className="right-24 top-16 hidden lg:block" size={64} />
      <Container>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <Eyebrow>Katalog</Eyebrow>
            <Heading className="mt-3">Produk yang pernah kami jahit</Heading>
            <p className="mt-3 text-[11px] text-muted">
              Menampilkan {sortedItems.length} dari {products.length} produk
            </p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:flex-row lg:w-auto lg:items-center">
            <label className="flex min-w-0 items-center gap-2 border border-ink bg-surface px-3 py-2 sm:min-w-[260px]">
              <Search size={14} className="shrink-0 text-muted" />
              <input
                type="search"
                value={searchQuery}
                onChange={(event) => onSearch?.(event.target.value)}
                placeholder="Cari produk atau bahan..."
                aria-label="Cari produk atau bahan"
                className="min-w-0 flex-1 bg-transparent text-[12px] outline-none placeholder:text-subtle"
              />
              {searchQuery && (
                <button type="button" aria-label="Hapus pencarian" onClick={() => onSearch?.('')} className="text-muted hover:text-ink">
                  <X size={13} />
                </button>
              )}
            </label>
            <label className="flex items-center gap-2 border border-ink bg-surface px-3 py-2">
              <span className="font-mono text-[9px] uppercase tracking-wider text-muted">Urutkan</span>
              <select
                value={sortBy}
                onChange={(event) => setSortBy(event.target.value)}
                aria-label="Urutkan katalog"
                className="min-w-0 cursor-pointer bg-transparent text-[11px] outline-none"
              >
                <option value="featured">Produk unggulan</option>
                <option value="name">Nama A–Z</option>
                <option value="price-asc">Harga terendah</option>
                <option value="price-desc">Harga tertinggi</option>
              </select>
            </label>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="Filter kategori produk">
          {Object.entries(categoryCounts).map(([name, total]) => (
            <button
              key={name}
              type="button"
              role="tab"
              aria-selected={category === name}
              onClick={() => onCategory(name)}
              className={`cursor-pointer border border-ink px-4 py-2 text-[11px] font-medium transition ${category === name ? 'bg-ink text-surface' : 'bg-surface hover:bg-paper'}`}
            >
              {name} ({total})
            </button>
          ))}
        </div>

        {usingFallback && (
          <p className="mt-6 border border-ink bg-paper px-4 py-3 text-[11px] text-muted">
            Server katalog tidak dapat dihubungi. Menampilkan data cadangan offline; informasi harga final tetap dikonfirmasi Owner.
          </p>
        )}

        <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
          {loading && products.length === 0
            ? Array.from({ length: 6 }).map((_, index) => (
                <div key={index} className="animate-pulse border border-ink bg-surface">
                  <div className="aspect-[3/4] bg-rule" />
                  <div className="space-y-2 border-t border-ink p-3">
                    <div className="h-3 w-4/5 bg-rule" />
                    <div className="h-2 w-2/3 bg-rule" />
                  </div>
                </div>
              ))
            : sortedItems.map((product) => (
                <a
                  key={product.slug}
                  href={`/produk/${encodeURIComponent(product.slug)}`}
                  aria-label={`Lihat detail ${product.name}`}
                  className="group cursor-pointer border border-ink bg-surface text-left transition hover:-translate-y-0.5 hover:shadow-[4px_4px_0_0_#222] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                >
                  <div className="relative aspect-[3/4] overflow-hidden bg-rule">
                    <img
                      src={`/images/${product.img}`}
                      alt={product.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                    />
                    {product.is_featured && (
                      <span className="absolute right-2 top-2 bg-ink px-2 py-1 font-mono text-[8px] uppercase tracking-wider text-surface">
                        Unggulan
                      </span>
                    )}
                    <span className="absolute bottom-2 left-2 bg-surface/90 px-1.5 py-0.5 font-mono text-[9px] text-muted">
                      {product.cat}
                    </span>
                  </div>
                  <div className="border-t border-ink p-3">
                    <p className="text-[12px] font-bold leading-snug">{product.name}</p>
                    <p className="mt-1 line-clamp-2 min-h-7 text-[10px] text-muted">{product.material || 'Bahan mengikuti pilihan katalog'}</p>
                    <p className="mt-2 font-mono text-[10px]">{priceLabel(product)}</p>
                    <p className="mt-1 font-mono text-[9px] text-muted">MOQ {product.min_order} pcs</p>
                  </div>
                </a>
              ))}
        </div>

        {!loading && sortedItems.length === 0 && (
          <div className="mt-8 border border-ink bg-surface px-6 py-12 text-center">
            <p className="font-serif text-2xl">Produk tidak ditemukan.</p>
            <p className="mt-2 text-[12px] text-muted">Coba kata kunci atau kategori yang berbeda.</p>
            <button
              type="button"
              onClick={() => {
                onCategory('Semua')
                onSearch?.('')
              }}
              className="mt-5 inline-flex items-center gap-2 border border-ink px-4 py-2.5 text-[11px] font-semibold transition hover:bg-ink hover:text-surface"
            >
              Reset pencarian <X size={13} />
            </button>
          </div>
        )}

        <div className="mt-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <p className="text-[11px] text-muted">
            Katalog dan tarif mengikuti API Ken Konveksi. Harga merupakan estimasi, bukan penawaran final.
          </p>
          <button
            type="button"
            onClick={() => {
              onCategory('Semua')
              onSearch?.('')
            }}
            className="inline-flex items-center justify-center gap-2 border border-ink px-5 py-2.5 text-[12px] font-medium transition hover:bg-ink hover:text-surface"
          >
            Lihat semua {categoryCounts.Semua ?? 0} produk <ArrowRight size={13} />
          </button>
        </div>
      </Container>
    </section>
  )
}
