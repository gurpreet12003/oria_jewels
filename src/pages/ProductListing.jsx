import { useMemo, useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { SlidersHorizontal, X, ChevronDown } from 'lucide-react'
import { CATEGORIES, PRODUCTS } from '../utils/constants'
import { useCategories, useProducts } from '../utils/apiHooks'
import ProductCard from '../components/ui/ProductCard'

const PRICE_BANDS = [
  { label: 'Under ₹25,000', min: 0, max: 25000 },
  { label: '₹25,000 – ₹50,000', min: 25000, max: 50000 },
  { label: '₹50,000 – ₹1,00,000', min: 50000, max: 100000 },
  { label: 'Above ₹1,00,000', min: 100000, max: Infinity },
]

const SORTS = [
  { label: 'Newest', value: 'newest' },
  { label: 'Price: Low to High', value: 'price-asc' },
  { label: 'Price: High to Low', value: 'price-desc' },
  { label: 'Discount: High to Low', value: 'discount-desc' },
]

export default function ProductListing() {
  const { category } = useParams()
  const [activeCat, setActiveCat] = useState(category || 'all')
  const [priceBand, setPriceBand] = useState(null)
  const [sort, setSort] = useState('newest')
  const [filtersOpen, setFiltersOpen] = useState(false)
  const { categories: CATEGORIES_LIVE } = useCategories(CATEGORIES)
  const { products: PRODUCTS_LIVE } = useProducts({}, PRODUCTS)

  // Keep local state in sync when navbar link changes the URL param
  useEffect(() => { setActiveCat(category || 'all') }, [category])

  const filtered = useMemo(() => {
    let list = [...PRODUCTS_LIVE]
    if (activeCat && activeCat !== 'all') {
      list = list.filter(p => p.category === activeCat)
    }
    if (priceBand) {
      list = list.filter(p => p.price >= priceBand.min && p.price < priceBand.max)
    }
    switch (sort) {
      case 'price-asc': list.sort((a, b) => a.price - b.price); break
      case 'price-desc': list.sort((a, b) => b.price - a.price); break
      case 'discount-desc':
        list.sort((a, b) =>
          ((b.oldPrice - b.price) / b.oldPrice) - ((a.oldPrice - a.price) / a.oldPrice)
        )
        break
      default: list.sort((a, b) => b.id - a.id)
    }
    return list
  }, [activeCat, priceBand, sort, PRODUCTS_LIVE])

  const activeCatObj = CATEGORIES_LIVE.find(c => c.slug === activeCat)
  const title = activeCat === 'all' ? 'All Jewellery' : (activeCatObj?.name || activeCat.replace('-', ' '))
  // Prefer a real product shot from this category for the banner background
  // (looks far better full-bleed than the small category thumbnail).
  const bannerImg = PRODUCTS_LIVE.find(p => p.category === activeCat)?.img || activeCatObj?.img

  return (
    <div className="bg-white">
      {/* Page header — shows a full category banner once a specific category
          is chosen (via navbar link or the sidebar filter), otherwise a
          plain header for the "All Jewellery" view. */}
      {activeCat !== 'all' && bannerImg ? (
        <div className="relative h-[240px] overflow-hidden sm:h-[300px] lg:h-[360px]">
          <img
            src={bannerImg}
            alt={activeCatObj?.name || title}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/45 to-black/70" />
          <div className="container-oria relative z-10 flex h-full flex-col items-center justify-center text-center text-white">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[3px] text-gold">Shop</p>
            <h1 className="text-4xl font-display text-white capitalize sm:text-5xl lg:text-6xl">{title}</h1>
            <p className="mt-3 text-sm text-white/80">
              {filtered.length} {filtered.length === 1 ? 'piece' : 'pieces'} found
            </p>
          </div>
        </div>
      ) : (
        <div className="border-b border-[#e7e2d8] bg-gold-soft/60">
          <div className="container-oria py-10 sm:py-14">
            <p className="eyebrow mb-2">Shop</p>
            <h1 className="text-3xl font-display capitalize sm:text-5xl text-white">{title}</h1>
            <p className="mt-2 text-sm text-neutral-500">
              {filtered.length} {filtered.length === 1 ? 'piece' : 'pieces'} found
            </p>
          </div>
        </div>
      )}

      <div className="container-oria py-10 sm:py-14">
        <div className="grid gap-10 lg:grid-cols-[260px_1fr]">

          {/* Mobile filter toggle */}
          <button
            onClick={() => setFiltersOpen(true)}
            className="btn btn-outline w-full justify-center lg:hidden"
          >
            <SlidersHorizontal size={16} /> Filters & Sort
          </button>

          {/* Sidebar filters (desktop) */}
          <aside className="hidden lg:block">
            <FilterPanel
              activeCat={activeCat} setActiveCat={setActiveCat}
              priceBand={priceBand} setPriceBand={setPriceBand}
              categories={CATEGORIES_LIVE}
            />
          </aside>

          {/* Mobile filter drawer */}
          {filtersOpen && (
            <div className="fixed inset-0 z-[60] lg:hidden">
              <div className="absolute inset-0 bg-black/40" onClick={() => setFiltersOpen(false)} />
              <div className="absolute right-0 top-0 h-full w-[85%] max-w-sm overflow-y-auto bg-white p-6 shadow-2xl">
                <div className="mb-6 flex items-center justify-between">
                  <h3 className="font-display text-2xl">Filters</h3>
                  <button onClick={() => setFiltersOpen(false)} aria-label="Close filters">
                    <X size={22} />
                  </button>
                </div>
                <FilterPanel
                  activeCat={activeCat} setActiveCat={setActiveCat}
                  priceBand={priceBand} setPriceBand={setPriceBand}
                  categories={CATEGORIES_LIVE}
                />
                <button
                  onClick={() => setFiltersOpen(false)}
                  className="btn btn-gold mt-6 w-full justify-center"
                >
                  Show {filtered.length} results
                </button>
              </div>
            </div>
          )}

          {/* Results */}
          <div>
            {/* Sort bar */}
            <div className="mb-6 hidden items-center justify-end gap-3 sm:flex">
              <span className="text-sm text-neutral-500">Sort by</span>
              <div className="relative">
                <select
                  value={sort}
                  onChange={e => setSort(e.target.value)}
                  className="appearance-none rounded-full border border-[#e7e2d8] bg-white px-5 py-2.5 pr-9 text-sm outline-none focus:border-gold"
                >
                  {SORTS.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
                </select>
                <ChevronDown size={15} className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-neutral-500" />
              </div>
            </div>

            {/* Mobile sort */}
            <div className="mb-6 sm:hidden">
              <select
                value={sort}
                onChange={e => setSort(e.target.value)}
                className="w-full rounded-full border border-[#e7e2d8] bg-white px-5 py-3 text-sm outline-none focus:border-gold"
              >
                {SORTS.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
              </select>
            </div>

            {filtered.length === 0 ? (
              <div className="rounded-lux border border-[#e7e2d8] py-20 text-center">
                <p className="text-neutral-500">No pieces match these filters just yet.</p>
                <button
                  onClick={() => { setActiveCat('all'); setPriceBand(null) }}
                  className="btn btn-outline mt-5"
                >
                  Clear filters
                </button>
              </div>
            ) : (
              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {filtered.map(p => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

function FilterPanel({ activeCat, setActiveCat, priceBand, setPriceBand, categories }) {
  return (
    <div className="space-y-8">
      <div>
        <h4 className="mb-4 text-xs font-semibold uppercase tracking-widest text-neutral-700">Category</h4>
        <div className="space-y-1">
          <FilterRow label="All Jewellery" active={activeCat === 'all'} onClick={() => setActiveCat('all')} />
          {categories.map(c => (
            <FilterRow key={c.slug} label={c.name} active={activeCat === c.slug} onClick={() => setActiveCat(c.slug)} />
          ))}
        </div>
      </div>

      <div>
        <h4 className="mb-4 text-xs font-semibold uppercase tracking-widest text-neutral-700">Price</h4>
        <div className="space-y-1">
          <FilterRow label="Any Price" active={!priceBand} onClick={() => setPriceBand(null)} />
          {PRICE_BANDS.map(b => (
            <FilterRow key={b.label} label={b.label} active={priceBand?.label === b.label} onClick={() => setPriceBand(b)} />
          ))}
        </div>
      </div>

      <div className="rounded-lux border border-[#e7e2d8] bg-gold-soft/60 p-5 text-sm text-neutral-600">
        BIS Hallmarked gold · Certified diamonds · Free insured shipping across India.
      </div>
    </div>
  )
}

function FilterRow({ label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`block w-full rounded-xl px-3 py-2.5 text-left text-[14.5px] transition-colors ${
        active ? 'bg-ink text-white' : 'text-neutral-600 hover:bg-gold-soft'
      }`}
    >
      {label}
    </button>
  )
}