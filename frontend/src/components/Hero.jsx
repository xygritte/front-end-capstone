import { useEffect, useMemo, useState } from 'react'
import { ArrowLeft, ArrowRight, MessageCircle, MessageSquare, FileText, Shirt } from 'lucide-react'
import { Btn, Doodle } from './ui'
import { HERO_FEATURES } from '../data'
import { priceLabel, waLink } from '../lib/estimate'
import { useCatalog } from '../context/CatalogContext'

const ICONS = { Shirt, MessageSquare, FileText, MessageCircle }

export default function Hero() {
  const { products, loading } = useCatalog()
  const slides = useMemo(() => {
    const featured = products.filter((product) => product.is_featured)
    return featured.length ? featured : products
  }, [products])
  const [activeIndex, setActiveIndex] = useState(0)
  const product = slides[activeIndex] ?? null

  useEffect(() => {
    if (activeIndex >= slides.length) setActiveIndex(0)
  }, [activeIndex, slides.length])

  useEffect(() => {
    if (slides.length < 2) return undefined
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length)
    }, 6500)
    return () => window.clearInterval(timer)
  }, [slides.length])

  const moveSlide = (direction) => {
    if (!slides.length) return
    setActiveIndex((current) => (current + direction + slides.length) % slides.length)
  }

  const title = product?.name ?? 'Pakaian custom'
  const image = product?.img ? `/images/${product.img}` : '/images/hoodie-hero.jpg'

  return (
    <section id="beranda" className="relative scroll-mt-24 px-6 pt-6 lg:px-12">
      <div className="relative grid min-h-[640px] overflow-hidden border border-ink bg-gradient-to-br from-night to-night-2 text-white lg:grid-cols-[1.45fr_1fr]">
        <div className="relative z-10 flex flex-col justify-center px-8 py-20 sm:px-12 lg:px-14">
          <p className="inline-flex w-fit items-center gap-2 border border-white/20 bg-white/5 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-white/70">
            <span className="h-1.5 w-1.5 rounded-full bg-white/70" />
            {product?.is_featured ? 'Produk unggulan' : 'Konveksi custom'} · Min. order {product?.min_order ?? 12} pcs
          </p>

          <h1 className="mt-8 max-w-[620px] font-serif text-[52px] leading-[0.98] tracking-tight sm:text-[68px]">
            Bikin <em>{title}</em>
            <br />lebih personal,
            <br />lebih bermakna.
          </h1>

          <p className="mt-6 max-w-[430px] text-[13px] leading-relaxed text-white/70">
            {product?.description || 'Pilih model dan bahan dari katalog, hitung perkiraan harga sendiri, lalu kirim pesananmu langsung ke WhatsApp Owner.'}
          </p>

          {product && (
            <p className="mt-4 font-mono text-[11px] text-white/65">
              {priceLabel(product)} <span className="px-1 text-white/30">/</span> MOQ {product.min_order} pcs
            </p>
          )}

          <div className="mt-8 flex flex-wrap gap-3">
            {product ? (
              <>
                <Btn variant="light" as="a" href={`/produk/${encodeURIComponent(product.slug)}`}>
                  Lihat detail produk <ArrowRight size={13} />
                </Btn>
                <Btn variant="ghost" as="a" href={`/?produk=${encodeURIComponent(product.slug)}#simulasi`}>
                  Simulasikan pesanan <ArrowRight size={13} />
                </Btn>
              </>
            ) : (
              <>
                <Btn variant="light" as="a" href="#katalog">Lihat katalog <ArrowRight size={13} /></Btn>
                <Btn variant="ghost" as="a" href={waLink('Halo Owner Ken Konveksi, saya ingin konsultasi produk custom.')}>
                  <MessageCircle size={13} /> Konsultasi
                </Btn>
              </>
            )}
          </div>

          <div className="mt-10 flex items-center gap-2">
            <span className="mr-2 font-mono text-[9px] uppercase tracking-wider text-white/40">
              {slides.length ? `${String(activeIndex + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}` : loading ? 'Memuat katalog' : 'Katalog'}
            </span>
            {slides.map((slide, index) => (
              <button
                key={slide.slug}
                type="button"
                aria-label={`Tampilkan ${slide.name}`}
                aria-pressed={activeIndex === index}
                onClick={() => setActiveIndex(index)}
                className={`h-1 transition-all ${activeIndex === index ? 'w-9 bg-white' : 'w-5 bg-white/30 hover:bg-white/60'}`}
              />
            ))}
          </div>
        </div>

        <div className="relative min-h-[420px] bg-night">
          <img
            key={product?.slug ?? 'hero-fallback'}
            src={image}
            alt={product?.name ?? 'Produk custom Ken Konveksi'}
            className="absolute inset-0 h-full w-full object-cover transition-opacity duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-night via-night/50 to-transparent lg:via-night/20" />
          {product && (
            <div className="absolute bottom-16 left-6 right-6 flex items-end justify-between gap-3">
              <p className="flex max-w-[75%] items-center gap-2 bg-surface px-3 py-2 text-[11px] font-medium text-ink">
                <span className="font-mono text-[9px] text-muted">{product.category}</span>
                <span className="truncate">{product.name}</span>
              </p>
              {slides.length > 1 && (
                <div className="flex gap-2">
                  <button type="button" aria-label="Produk sebelumnya" onClick={() => moveSlide(-1)} className="grid h-9 w-9 place-items-center border border-white/50 bg-night/50 text-white transition hover:bg-white hover:text-ink">
                    <ArrowLeft size={14} />
                  </button>
                  <button type="button" aria-label="Produk berikutnya" onClick={() => moveSlide(1)} className="grid h-9 w-9 place-items-center border border-white/50 bg-night/50 text-white transition hover:bg-white hover:text-ink">
                    <ArrowRight size={14} />
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        <Doodle dark className="left-[52%] top-10 hidden lg:block" />
      </div>

      <div className="relative z-10 mx-6 -mt-14 grid grid-cols-2 border border-ink bg-surface lg:grid-cols-4">
        {HERO_FEATURES.map((feature, index) => {
          const Icon = ICONS[feature.icon]
          return (
            <div key={feature.title} className={`p-6 ${index ? 'lg:border-l lg:border-rule' : ''} ${index % 2 ? 'border-l border-rule lg:border-l' : ''}`}>
              <span className="grid h-10 w-10 place-items-center bg-ink text-surface"><Icon size={16} /></span>
              <h3 className="mt-5 text-[13px] font-bold">{feature.title}</h3>
              <p className="mt-1.5 text-[11px] leading-relaxed text-muted">{feature.text}</p>
            </div>
          )
        })}
      </div>
    </section>
  )
}
