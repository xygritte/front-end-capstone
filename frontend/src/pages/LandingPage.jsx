import { useState } from 'react'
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
import { PRODUCTS } from '../data'

export default function LandingPage() {
  const [category, setCategory] = useState('Semua')
  const [productId, setProductId] = useState('PR027')

  // Pilih produk dari katalog -> isi simulasi lalu gulir ke sana
  const pickProduct = (id) => { setProductId(id); scrollToId('simulasi') }
  // "Mulai kustom" pada kartu kategori -> pilih produk pertama kategori itu
  const startCategory = (cat) => pickProduct(PRODUCTS.find((p) => p.cat === cat).id)

  return (
    <>
      <Navbar onCategory={setCategory} />
      <main>
        <Hero />
        <Categories onStart={startCategory} />
        <Highlights />
        <Catalog category={category} onCategory={setCategory} onPick={pickProduct} />
        <Simulator productId={productId} onProduct={setProductId} />
        <HowTo />
        <Reviews />
        <Faq />
      </main>
      <Footer />
      <KenChat />
    </>
  )
}
