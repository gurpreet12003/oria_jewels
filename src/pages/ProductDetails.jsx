import { useState, useEffect } from 'react'
import { useParams, Link, Navigate } from 'react-router-dom'
import { Heart, ShieldCheck, Truck, RefreshCcw, Minus, Plus, Star, ChevronRight, ShoppingBag, CheckCircle2 } from 'lucide-react'
import { createPortal } from 'react-dom'
import { useCart } from '../context/CartContext'
import { getProductBySlug, getRelatedProducts } from '../utils/constants'
import { ProductAPI } from '../services/api'
import { adaptProduct } from '../utils/adapters'
import { useProducts } from '../utils/apiHooks'
import ProductCard from '../components/ui/ProductCard'

const TABS = ['Description', 'Details & Care', 'Shipping & Returns', 'Reviews']

export default function ProductDetails() {
  const { slug } = useParams()
  const fallbackProduct = getProductBySlug(slug)
  const [product, setProduct] = useState(fallbackProduct || null)
  const [notFound, setNotFound] = useState(false)
  const { addToCart } = useCart()
  const [qty, setQty] = useState(1)
  const [liked, setLiked] = useState(false)
  const [tab, setTab] = useState(TABS[0])
  const [added, setAdded] = useState(false)

  useEffect(() => {
    let cancelled = false
    setNotFound(false)
    ProductAPI.get(slug)
      .then((res) => { if (!cancelled) setProduct(adaptProduct(res.data)) })
      .catch(() => {
        // fall back to the static catalog entry if the API doesn't have this product
        if (cancelled) return
        const fallback = getProductBySlug(slug)
        if (fallback) setProduct(fallback)
        else setNotFound(true)
      })
    return () => { cancelled = true }
  }, [slug])

  // Related products: prefer live products in the same category, fall back
  // to the static catalog's related picks.
  const { products: liveCategoryProducts } = useProducts(
    product?.category ? { category_slug: product.category } : {},
    []
  )
  const related = product
    ? (liveCategoryProducts.length
        ? liveCategoryProducts.filter((p) => p.id !== product.id).slice(0, 4)
        : getRelatedProducts(product, 4))
    : []

  if (notFound) return <Navigate to="/products" replace />
  if (!product) return null

  const discount = Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)

  const handleAdd = () => {
    addToCart({
      id: product.id, slug: product.slug, name: product.name,
      price: product.price, oldPrice: product.oldPrice, img: product.img,
    }, qty)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <div className="bg-white">
      {/* Breadcrumb */}
      <div className="container-oria flex items-center gap-2 pt-6 text-[13px] text-neutral-500">
        <Link to="/" className="hover:text-gold-dark">Home</Link>
        <ChevronRight size={13} />
        <Link to={`/products/${product.category}`} className="capitalize hover:text-gold-dark">{product.category}</Link>
        <ChevronRight size={13} />
        <span className="text-neutral-700">{product.name}</span>
      </div>

      <div className="container-oria grid gap-10 py-8 lg:grid-cols-2 lg:gap-16 lg:py-14">

        {/* Gallery */}
        <div>
          <div className="relative overflow-hidden rounded-lux border border-[#e7e2d8]">
            <span className="absolute left-4 top-4 z-10 rounded-full bg-gradient-to-r from-red-500 to-pink-500 px-4 py-1 text-[11px] font-bold uppercase tracking-[2px] text-white shadow-lg">
              {discount}% OFF
            </span>
            <img src={product.img} alt={product.name} loading="lazy" className="h-[380px] w-full object-cover sm:h-[460px] lg:h-[560px]" />
          </div>
          <div className="mt-4 grid grid-cols-4 gap-3">
            {(product.images && product.images.length > 1 ? product.images : [product.img, product.img, product.img, product.img]).slice(0, 4).map((src, i) => (
              <div key={i} className="aspect-square overflow-hidden rounded-xl border border-[#e7e2d8]">
                <img src={src} alt="" loading="lazy" className="h-full w-full object-cover" />
              </div>
            ))}
          </div>
        </div>

        {/* Info */}
        <div>
          <p className="eyebrow mb-3">{product.category}</p>
          <h1 className="text-3xl font-display leading-tight sm:text-4xl">{product.name}</h1>

          <div className="mt-3 flex items-center gap-2">
            {[1, 2, 3, 4, 5].map(s => <Star key={s} size={16} className="fill-gold text-gold" />)}
            <span className="text-sm text-neutral-500">(128 reviews)</span>
          </div>

          <div className="mt-5 flex items-end gap-3">
            <span className="text-3xl font-semibold text-ink">₹{product.price.toLocaleString('en-IN')}</span>
            <span className="pb-1 text-lg text-neutral-400 line-through">₹{product.oldPrice.toLocaleString('en-IN')}</span>
            <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">Save {discount}%</span>
          </div>
          <p className="mt-1 text-xs text-neutral-500">Inclusive of all taxes</p>

          <p className="mt-6 max-w-lg leading-7 text-neutral-600">{product.desc}</p>

          {/* Qty + Add to cart */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <div className="flex items-center rounded-full border border-[#e7e2d8]">
              <button onClick={() => setQty(q => Math.max(1, q - 1))} className="flex h-12 w-12 items-center justify-center text-neutral-600 hover:text-gold-dark" aria-label="Decrease quantity">
                <Minus size={16} />
              </button>
              <span className="w-10 text-center font-medium">{qty}</span>
              <button onClick={() => setQty(q => q + 1)} className="flex h-12 w-12 items-center justify-center text-neutral-600 hover:text-gold-dark" aria-label="Increase quantity">
                <Plus size={16} />
              </button>
            </div>

            <button onClick={handleAdd} className="btn btn-primary bg-[#123524] flex-1 sm:flex-none sm:px-10">
              {added ? 'Added to Bag ✓' : 'Add to Bag'}
            </button>

            <button
              onClick={() => setLiked(!liked)}
              aria-label="Add to wishlist"
              className={`flex h-[54px] w-[54px] items-center justify-center rounded-full border transition-colors ${
                liked ? 'border-red-500 bg-red-500 text-white' : 'border-[#e7e2d8] text-neutral-600 hover:border-red-400 hover:text-red-500'
              }`}
            >
              <Heart size={20} className={liked ? 'fill-current' : ''} />
            </button>
          </div>

          {added && (
            <p className="mt-3 text-sm text-green-700">
              Added to your bag. <Link to="/cart" className="font-semibold underline">View Bag →</Link>
            </p>
          )}

          {/* Trust strip */}
          <div className="mt-10 grid grid-cols-1 gap-4 border-t border-[#e7e2d8] pt-8 sm:grid-cols-3">
            <TrustItem icon={ShieldCheck} title="BIS Hallmarked" text="Certified purity" />
            <TrustItem icon={Truck} title="Free Shipping" text="Insured delivery" />
            <TrustItem icon={RefreshCcw} title="Easy Exchange" text="Lifetime exchange" />
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="container-oria pb-16">
        <div className="flex flex-wrap gap-2 border-b border-[#e7e2d8]">
          {TABS.map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-4 py-3 text-sm font-medium transition-colors sm:px-6 ${
                tab === t ? 'border-b-2 border-gold text-ink' : 'text-neutral-500 hover:text-ink'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="max-w-2xl py-8 leading-7 text-neutral-600">
          {tab === 'Description' && <p>{product.desc} Every ORIA piece is finished by hand and quality-checked before it ships, so the piece you receive matches what you see here.</p>}
          {tab === 'Details & Care' && (
            <ul className="list-inside list-disc space-y-2">
              <li>Material: Gold-plated sterling silver / brass base as per category</li>
              <li>Stones: Cubic zirconia / cultured pearls (varies by design)</li>
              <li>Care: Store in the pouch provided, avoid contact with perfume and water</li>
              <li>Plating: Anti-tarnish, skin-friendly finish</li>
            </ul>
          )}
          {tab === 'Shipping & Returns' && (
            <ul className="list-inside list-disc space-y-2">
              <li>Free insured shipping across India, dispatched within 24–48 hours</li>
              <li>7-day easy returns on unused items in original packaging</li>
              <li>Lifetime exchange on manufacturing defects</li>
            </ul>
          )}
          {tab === 'Reviews' && <p>128 verified buyers rated this piece 4.8 out of 5. Reviews module coming soon.</p>}
        </div>
      </div>

      {/* Related products */}
      {related.length > 0 && (
        <div className="border-t border-[#e7e2d8] bg-gold-soft/40 py-16">
          <div className="container-oria">
            <h2 className="mb-8 text-center text-3xl font-display">You May Also Like</h2>
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
              {related.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        </div>
      )}

      {/* ================= Added to Cart toast (portal to <body>, fixed to viewport) ================= */}

      {typeof document !== 'undefined' &&
        createPortal(
          <div
            className={`pointer-events-none fixed left-1/2 top-6 z-[9999] w-[calc(100%-2.5rem)] max-w-[360px] -translate-x-1/2 transition-all duration-500 ease-out sm:top-8 ${
              added ? 'translate-y-0 opacity-100' : '-translate-y-8 opacity-0'
            }`}
          >
            <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[#123524] px-4 py-3.5 text-white shadow-2xl sm:px-5">

              <div className="h-11 w-11 shrink-0 overflow-hidden rounded-full border border-yellow-500/40 bg-white/10">
                <img src={product.img} alt="" className="h-full w-full object-cover" />
              </div>

              <div className="min-w-0 flex-1 text-left">
                <p className="flex items-center gap-1.5 text-[13px] font-semibold text-yellow-400">
                  <CheckCircle2 size={15} className="shrink-0" />
                  Added to Cart
                </p>
                <p className="mt-0.5 truncate text-xs text-white/70">
                  {product.name} {qty > 1 ? `× ${qty}` : ''}
                </p>
              </div>

              <ShoppingBag size={18} className="shrink-0 text-yellow-500" />

            </div>
          </div>,
          document.body
        )}

    </div>
  )
}

function TrustItem({ icon: Icon, title, text }) {
  return (
    <div className="flex items-center gap-3">
      <Icon size={22} className="shrink-0 text-gold-dark" />
      <div>
        <p className="text-sm font-semibold text-ink">{title}</p>
        <p className="text-xs text-neutral-500">{text}</p>
      </div>
    </div>
  )
}