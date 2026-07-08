// Maps the new Node/Express + MySQL admin API's response shapes into the
// { id, slug, name, category, price, oldPrice, img, hoverImg, desc } shape
// that ProductCard, ProductListing, ProductDetails, etc. already expect.
// This means we didn't have to rewrite every component's JSX/markup —
// only where the data comes from.

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'
// Uploaded images (e.g. /uploads/xyz.jpg) are served from the API's origin,
// not under /api, so strip a trailing /api before prefixing image paths.
export const ASSET_BASE = API_URL.replace(/\/api\/?$/, '')

const FALLBACK_IMG = 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=700&q=80'

function toAbsoluteImage(path) {
  if (!path) return null
  if (path.startsWith('http')) return path
  return `${ASSET_BASE}${path}`
}

export function adaptProduct(p) {
  if (!p) return null
  const images = (p.images || [])
    .slice()
    .sort((a, b) => a.display_order - b.display_order)
    .map((i) => toAbsoluteImage(i.image_url))

  return {
    id: p.id,
    slug: p.slug,
    name: p.name,
    category: p.category?.slug || 'uncategorized',
    categoryName: p.category?.name || '',
    price: Number(p.price),
    oldPrice: p.compare_at_price ? Number(p.compare_at_price) : Number(p.price),
    img: images[0] || FALLBACK_IMG,
    hoverImg: images[1] || images[0] || FALLBACK_IMG,
    images: images.length ? images : [FALLBACK_IMG],
    desc: p.description || '',
    isBestSeller: !!p.is_best_seller,
    isNewArrival: !!p.is_new_arrival,
    stock: p.stock_quantity,
    segments: (p.segments || []).map((s) => s.slug)
  }
}

export function adaptCategory(c) {
  return {
    name: c.name,
    slug: c.slug,
    img: toAbsoluteImage(c.image_url)
  }
}

export function adaptSiteContent(content) {
  return {
    logoUrl: toAbsoluteImage(content.logo_url),
    faviconUrl: toAbsoluteImage(content.favicon_url),
    heroImages: [content.hero_image_1, content.hero_image_2, content.hero_image_3]
      .map(toAbsoluteImage)
      .filter(Boolean),
    heroTitle: content.hero_title || '',
    heroSubtitle: content.hero_subtitle || ''
  }
}
