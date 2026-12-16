import { useEffect, useState } from 'react'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Categories from '../components/Categories'
import Highlights from '../components/Highlights'
import Catalog from '../components/Catalog'
import Simulator from '../components/Simulator'
import HowTo from '../components/HowTo'
import Reviews from '../components/Reviews'
import Faq from '../components/Faq'
import Footer from '../components/Footer'
import KenChat from '../components/KenChat'
import { scrollToId } from '../components/ui'
import { useCatalog } from '../context/CatalogContext'

const DEFAULT_CATEGORY = 'Semua'

function getInitialCategory() {
  return new URLSearchParams(window.location.search).get('kategori') || DEFAULT_CATEGORY
}

function getInitialProduct() {
  return new URLSearchParams(window.location.search).get('produk') || ''
}

function getInitialSearch() {
  return new URLSearchParams(window.location.search).get('q') || ''
}

export default function LandingPage() {
  const { products, categoryCounts, loading, getProduct } = useCatalog()
  const [category, setCategory] = useState(getInitialCategory)
  const [productSlug, setProductSlug] = useState(getInitialProduct)
  const [searchQuery, setSearchQuery] = useState(getInitialSearch)

  useEffect(() => {
    if (loading) return
    if (category !== DEFAULT_CATEGORY && !(category in categoryCounts)) {
      setCategory(DEFAULT_CATEGORY)
    }
    if (!getProduct(productSlug)) {
      setProductSlug(products[0]?.slug ?? '')
    }
  }, [loading, category, categoryCounts, getProduct, productSlug, products])

  useEffect(() => {
    if (window.location.hash !== '#simulasi') return
    const timer = window.setTimeout(() => scrollToId('simulasi'), 0)
    return () => window.clearTimeout(timer)
  }, [])

  const chooseCategory = (label) => {
    setCategory(label)
    scrollToId('katalog')
  }

  const searchCatalog = (value) => {
    setSearchQuery(value)
    scrollToId('katalog')
  }

  return (
    <>
      <Navbar onCategory={chooseCategory} onSearch={searchCatalog} />
      <main>
        <Hero />
        <Categories onStart={chooseCategory} />
        <Highlights />
        <Catalog
          category={category}
          onCategory={setCategory}
          searchQuery={searchQuery}
          onSearch={setSearchQuery}
        />
        <Simulator productSlug={productSlug} onProduct={setProductSlug} />
        <HowTo />
        <Reviews />
        <Faq />
      </main>
      <Footer />
      <KenChat />
    </>
  )
}
