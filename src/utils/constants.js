export const SITE_NAME = 'ORIA JEWELS'

// Categories aligned with Navbar links (src/components/common/Navbar.jsx)
export const CATEGORIES = [
  { name: 'Rings', slug: 'rings', img: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&q=80' },
  { name: 'Necklaces', slug: 'necklaces', img: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&q=80' },
  { name: 'Earrings', slug: 'earrings', img: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&q=80' },
  { name: 'Bracelets', slug: 'bracelets', img: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600&q=80' },
  { name: 'Mangalsutra', slug: 'mangalsutra', img: 'https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?w=600&q=80' },
  { name: 'Anklets', slug: 'gold', img: '/images/gold-bangles.jpg' },
  { name: 'Pendant', slug: 'diamond', img: '/images/hero-jewellery.png' },
  { name: 'combos', slug: 'combos', img: '/images/hero-jewellery.png' },
  { name: 'Bangles', slug: 'Bangles', img: '/images/gold-bangles.jpg' },
  { name: 'Pearl Neackles', slug: 'Pearl', img: '/images/jwellery_logo.jpg' },
]

// Fallback image pool (all confirmed present in this project / already used in the design)
const IMG = {

  ring: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=700&q=80',
  necklace: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=700&q=80',
  earring: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=700&q=80',
  bracelet: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=700&q=80',
  mangalsutra: 'https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?w=700&q=80',
  emerald: 'https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=700&q=80',
  bangles: '/images/gold-bangles.jpg',
  kundan: '/images/kundan-choker.jpg',
  diamondEarring: '/images/diamond-earrings.jpg',
  hero: '/images/hero-jewellery-web.jpg',
}

export const PRODUCTS = [
  // Rings
  { id: 1, slug: 'aurelia-diamond-ring', name: 'Aurelia Diamond Ring', category: 'rings', price: 48900, oldPrice: 55900, img: IMG.ring, desc: 'A brilliant solitaire-inspired diamond ring set in 18KT gold-plated sterling silver, designed for everyday elegance.' },
  { id: 2, slug: 'floral-halo-ring', name: 'Floral Halo Ring', category: 'rings', price: 32900, oldPrice: 38900, img: IMG.kundan, desc: 'Delicate floral halo design with cubic zirconia stones, perfect for engagements and celebrations.' },
  { id: 3, slug: 'royal-solitaire-ring', name: 'Royal Solitaire Ring', category: 'rings', price: 41900, oldPrice: 47900, img: IMG.ring, desc: 'A timeless solitaire ring crafted for those who love understated luxury.' },

  // Necklaces
  { id: 4, slug: 'noor-gold-necklace-set', name: 'Noor Royal Necklace Set', category: 'necklaces', price: 124900, oldPrice: 139900, img: IMG.necklace, desc: 'An heirloom-style bridal necklace set with intricate temple-inspired detailing.' },
  { id: 5, slug: 'emerald-necklace', name: 'Emerald Statement Necklace', category: 'necklaces', price: 79900, oldPrice: 89900, img: IMG.emerald, desc: 'Deep emerald-toned stones set in antique gold finish for a regal statement look.' },
  { id: 6, slug: 'kundan-choker', name: 'Kundan Bridal Choker', category: 'necklaces', price: 98900, oldPrice: 112900, img: IMG.kundan, desc: 'Traditional Kundan choker handcrafted for weddings and festive occasions.' },

  // Earrings
  { id: 7, slug: 'ira-pearl-drop-earrings', name: 'Ira Pearl Drop Earrings', category: 'earrings', price: 21900, oldPrice: 25900, img: IMG.earring, desc: 'Freshwater pearl drops paired with gold-toned studs for a graceful finish.' },
  { id: 8, slug: 'diamond-stud-earrings', name: 'Diamond Stud Earrings', category: 'earrings', price: 27900, oldPrice: 31900, img: IMG.diamondEarring, desc: 'Classic diamond-cut studs that go from desk to dinner effortlessly.' },
  { id: 9, slug: 'chandbali-earrings', name: 'Chandbali Earrings', category: 'earrings', price: 18900, oldPrice: 22900, img: IMG.earring, desc: 'Crescent-shaped Chandbali earrings with intricate filigree work.' },

  // Bracelets
  { id: 10, slug: 'zoya-tennis-bracelet', name: 'Zoya Tennis Bracelet', category: 'bracelets', price: 65900, oldPrice: 73900, img: IMG.bracelet, desc: 'A sparkling tennis bracelet lined with cubic zirconia stones.' },
  { id: 11, slug: 'gold-cuff-bracelet', name: 'Gold Cuff Bracelet', category: 'bracelets', price: 45900, oldPrice: 52900, img: IMG.bangles, desc: 'An open cuff bracelet with a brushed gold finish for a modern edge.' },
  { id: 12, slug: 'charm-bracelet', name: 'Layered Charm Bracelet', category: 'bracelets', price: 28900, oldPrice: 33900, img: IMG.bracelet, desc: 'Delicate layered chains with charm detailing, perfect for daily wear.' },

  // Mangalsutra
  { id: 13, slug: 'designer-mangalsutra', name: 'Designer Mangalsutra', category: 'mangalsutra', price: 54900, oldPrice: 61900, img: IMG.mangalsutra, desc: 'A contemporary mangalsutra design with black bead detailing and a gold pendant.' },
  { id: 14, slug: 'diamond-mangalsutra', name: 'Diamond Drop Mangalsutra', category: 'mangalsutra', price: 68900, oldPrice: 76900, img: IMG.mangalsutra, desc: 'Elegant diamond drop pendant on a fine black bead chain.' },
  { id: 15, slug: 'classic-mangalsutra', name: 'Classic Vati Mangalsutra', category: 'mangalsutra', price: 39900, oldPrice: 45900, img: IMG.mangalsutra, desc: 'A traditional vati-style mangalsutra, timeless and everyday-friendly.' },

  // Gold
  { id: 16, slug: 'gold-bangles-set', name: 'Traditional Gold Bangles (Set of 2)', category: 'gold', price: 45900, oldPrice: 52900, img: IMG.bangles, desc: 'BIS Hallmarked gold-finish bangles with intricate temple carving.' },
  { id: 17, slug: 'gold-jhumka-earrings', name: 'Gold Jhumka Earrings', category: 'gold', price: 24900, oldPrice: 28900, img: IMG.bangles, desc: 'Classic bell-shaped jhumkas finished in 22KT-look gold plating.' },
  { id: 18, slug: 'gold-coin-pendant', name: 'Gold Coin Pendant Chain', category: 'gold', price: 33900, oldPrice: 38900, img: IMG.bangles, desc: 'A Lakshmi coin pendant on a fine gold-plated chain.' },

  // Diamond
  { id: 19, slug: 'diamond-tennis-necklace', name: 'Diamond Tennis Necklace', category: 'diamond', price: 154900, oldPrice: 174900, img: IMG.diamondEarring, desc: 'A dazzling tennis necklace lined edge-to-edge with brilliant-cut stones.' },
  { id: 20, slug: 'diamond-halo-pendant', name: 'Diamond Halo Pendant', category: 'diamond', price: 58900, oldPrice: 66900, img: IMG.diamondEarring, desc: 'A radiant halo pendant designed to catch the light from every angle.' },
  { id: 21, slug: 'diamond-bracelet', name: 'Diamond Line Bracelet', category: 'diamond', price: 71900, oldPrice: 81900, img: IMG.diamondEarring, desc: 'A sleek line bracelet of brilliant-cut stones set in white gold finish.' },

  // Bridal / Featured extras
  { id: 22, slug: 'bridal-set', name: 'Signature Bridal Jewellery Set', category: 'necklaces', price: 189900, oldPrice: 209900, img: IMG.emerald, desc: 'A complete bridal set — necklace, earrings and maang tikka — for the big day.' },
  { id: 23, slug: 'pearl-mangatikka', name: 'Pearl Maang Tikka', category: 'mangalsutra', price: 16900, oldPrice: 19900, img: IMG.mangalsutra, desc: 'A delicate pearl-studded maang tikka for festive and bridal styling.' },
  { id: 24, slug: 'rose-gold-ring', name: 'Rose Gold Promise Ring', category: 'rings', price: 26900, oldPrice: 30900, img: IMG.ring, desc: 'A minimal rose-gold finish ring, perfect for stacking or gifting.' },
]

export const getProductBySlug = (slug) => PRODUCTS.find(p => p.slug === slug)
export const getRelatedProducts = (product, limit = 4) =>
  PRODUCTS.filter(p => p.category === product?.category && p.id !== product?.id).slice(0, limit)
