// // // import { Link, NavLink } from 'react-router-dom'
// // // import { useCart } from '../../context/CartContext'
// // // import { useAuth } from '../../context/AuthContext'
// // // import { Search, ShoppingBag, Menu, X, ChevronDown } from 'lucide-react'
// // // import { useState } from 'react'
// // // import { CATEGORIES } from '../../utils/constants'
// // // import { useCategories, useSiteContent } from '../../utils/apiHooks'

// // // const navLinks = [
// // //   { name: 'Home', to: '/' },
// // //   { name: 'Shop', to: '/products' },
// // //   { name: 'About', to: '/about' },
// // //   { name: 'Contact', to: '/contact' },
// // // ]

// // // const FALLBACK_LOGO = '/images/jwellery_logo.jpg'

// // // export default function Navbar() {
// // //   const { count } = useCart()
// // //   const { isAuth, user, logout } = useAuth()
// // //   const [open, setOpen] = useState(false)
// // //   const [shopOpen, setShopOpen] = useState(false)
// // //   const [mobileShopOpen, setMobileShopOpen] = useState(false)
// // //   const { categories } = useCategories(CATEGORIES)
// // //   const { content } = useSiteContent()
// // //   const logo = content.logoUrl || FALLBACK_LOGO

// // //   return (
// // //     <header className="sticky top-0 z-50 border-b border-[#e9e1cf] bg-black backdrop-blur-md">

// // //       {/* Announcement strip */}
// // //       <div className="bg-[#161311] py-[7px] text-center text-[11px] font-medium tracking-[2.5px] text-[#e6c98b]">
// // //         FREE INSURED SHIPPING&nbsp;&nbsp;·&nbsp;&nbsp;LIFETIME EXCHANGE&nbsp;&nbsp;·&nbsp;&nbsp;BIS HALLMARKED
// // //       </div>

// // //       <nav className="container-oria relative flex h-[86px] items-center justify-between gap-6">

// // //         {/* ============ Logo ============ */}
// // //         <Link
// // //           to="/"
// // //           className="relative z-10 flex h-full w-36 shrink-0 items-center overflow-visible sm:w-40 lg:w-48"
// // //         >
// // //           <img
// // //             src={logo}
// // //             alt="Oira Jewels"
// // //             width="130" height="120"
// // //             fetchpriority="high"
// // //             className="pointer-events-none absolute left-0 top-1/2 h-32 w-auto -translate-y-1/2 object-contain drop-shadow-[0_6px_14px_rgba(190,150,60,0.28)] transition-transform duration-500 sm:h-36 lg:h-20"
// // //           />
// // //         </Link>

// // //         {/* ============ Center Nav Links ============ */}
// // //         <div className="hidden flex-1 items-center justify-center gap-10 text-[13.5px] uppercase tracking-[1.5px] text-white lg:flex font-bold">
// // //           {navLinks.map((c) =>
// // //             c.name === 'Shop' ? (
// // //               <div
// // //                 key={c.to}
// // //                 className="relative"
// // //                 onMouseEnter={() => setShopOpen(true)}
// // //                 onMouseLeave={() => setShopOpen(false)}
// // //               >
// // //                 <NavLink
// // //                   to={c.to}
// // //                   className={({ isActive }) =>
// // //                     `group relative flex items-center gap-1 py-2 transition-colors duration-300 ${
// // //                       isActive ? 'text-[#a97e2b]' : 'hover:text-[#a97e2b]'
// // //                     }`
// // //                   }
// // //                 >
// // //                   {c.name}
// // //                   <ChevronDown size={13} className={`transition-transform duration-300 ${shopOpen ? 'rotate-180' : ''}`} />
// // //                 </NavLink>

// // //                 {/* Dropdown */}
// // //                 <div
// // //                   className={`absolute left-1/2 top-full z-20 w-64 -translate-x-1/2 rounded-2xl border border-[#e9e1cf] bg-white p-3 shadow-lux-lg transition-all duration-200 ${
// // //                     shopOpen ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-2 opacity-0'
// // //                   }`}
// // //                 >
// // //                   <div className="grid grid-cols-2 gap-1">
// // //                     {categories.map((cat) => (
// // //                       <Link
// // //                         key={cat.slug}
// // //                         to={`/products/${cat.slug}`}
// // //                         className="rounded-xl px-3 py-2.5 text-left text-[12.5px] normal-case tracking-normal text-[#3a352d] transition-colors hover:bg-gold-soft hover:text-[#a97e2b]"
// // //                       >
// // //                         {cat.name}
// // //                       </Link>
// // //                     ))}
// // //                   </div>
// // //                   <Link
// // //                     to="/products"
// // //                     className="mt-2 block rounded-xl bg-[#161311] px-3 py-2.5 text-center text-[12px] normal-case tracking-normal text-[#e6c98b] transition-colors hover:bg-[#2a2a2a]"
// // //                   >
// // //                     View All Jewellery →
// // //                   </Link>
// // //                 </div>
// // //               </div>
// // //             ) : (
// // //               <NavLink
// // //                 key={c.to}
// // //                 to={c.to}
// // //                 end={c.to === '/'}
// // //                 className={({ isActive }) =>
// // //                   `group relative py-2 transition-colors duration-300 ${
// // //                     isActive ? 'text-[#a97e2b]' : 'hover:text-[#a97e2b]'
// // //                   }`
// // //                 }
// // //               >
// // //                 {({ isActive }) => (
// // //                   <>
// // //                     {c.name}
// // //                     <span
// // //                       className={`pointer-events-none absolute -bottom-[1px] left-0 h-[1.5px] bg-gradient-to-r from-[#c8a24d] to-[#8f6a24] transition-all duration-300 ${
// // //                         isActive ? 'w-full' : 'w-0 group-hover:w-full'
// // //                       }`}
// // //                     />
// // //                   </>
// // //                 )}
// // //               </NavLink>
// // //             )
// // //           )}
// // //         </div>

// // //         {/* ============ Right actions ============ */}
// // //         <div className="flex shrink-0 items-center gap-5 text-[13px] font-medium text-white">

// // //           <Link
// // //             to="/products"
// // //             className="hidden items-center font-bold gap-1.5 transition-colors duration-300 hover:text-[#a97e2b] sm:flex"
// // //           >
// // //             <Search size={17} strokeWidth={1.75} />
// // //             <span className="hidden xl:inline">Search</span>
// // //           </Link>

// // //           <Link
// // //             to="/cart"
// // //             className="flex items-center gap-1.5 transition-colors duration-300 hover:text-[#a97e2b]"
// // //           >
// // //             <span className="relative">
// // //               <ShoppingBag size={19} strokeWidth={1.75} />
// // //               {count > 0 && (
// // //                 <span className="absolute -right-1.5 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#a97e2b] text-[9px] font-semibold text-white">
// // //                   {count}
// // //                 </span>
// // //               )}
// // //             </span>
        
// // //           </Link>

// // //           {isAuth ? (
// // //             <button
// // //               onClick={logout}
// // //               className="hidden text-[#7a7266] transition-colors duration-300 hover:text-[#161311] sm:inline"
// // //             >
// // //               Hi, {user?.name?.split(' ')[0]}
// // //             </button>
// // //           ) : (
// // //             <Link
// // //               to="/login"
// // //               className="hidden transition-colors duration-300 font-bold hover:text-[#a97e2b] sm:inline"
// // //             >
// // //               Login
// // //             </Link>
// // //           )}

// // //           <button
// // //             aria-label="Toggle menu"
// // //             className="-mr-1 flex h-9 w-9 items-center justify-center text-[#3a352d] lg:hidden"
// // //             onClick={() => setOpen(!open)}
// // //           >
// // //             {open ? <X size={22} /> : <Menu size={22} />}
// // //           </button>
// // //         </div>
// // //       </nav>

// // //       {/* Thin gold hairline under the whole header */}
// // //       <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#c8a24d] to-transparent opacity-70" />

// // //       {/* ============ Mobile menu ============ */}
// // //       <div
// // //         className={`overflow-hidden border-b border-[#e9e1cf] bg-white transition-[max-height] duration-400 ease-in-out lg:hidden ${
// // //           open ? 'max-h-[720px]' : 'max-h-0'
// // //         }`}
// // //       >
// // //         <div className="flex flex-col gap-1 px-6 py-5">
// // //           {navLinks.map((c) =>
// // //             c.name === 'Shop' ? (
// // //               <div key={c.to} className="border-b border-[#f1ece0]">
// // //                 <div className="flex items-center justify-between py-3">
// // //                   <NavLink
// // //                     to={c.to}
// // //                     onClick={() => setOpen(false)}
// // //                     className={({ isActive }) =>
// // //                       `text-[14px] font-medium uppercase tracking-[1.5px] transition-colors ${
// // //                         isActive ? 'text-[#a97e2b]' : 'text-[#3a352d] hover:text-[#a97e2b]'
// // //                       }`
// // //                     }
// // //                   >
// // //                     {c.name}
// // //                   </NavLink>
// // //                   <button
// // //                     aria-label="Toggle shop categories"
// // //                     onClick={() => setMobileShopOpen(!mobileShopOpen)}
// // //                     className="p-1 text-[#3a352d]"
// // //                   >
// // //                     <ChevronDown size={18} className={`transition-transform duration-300 ${mobileShopOpen ? 'rotate-180' : ''}`} />
// // //                   </button>
// // //                 </div>
// // //                 <div className={`overflow-hidden transition-[max-height] duration-300 ${mobileShopOpen ? 'max-h-96 pb-3' : 'max-h-0'}`}>
// // //                   <div className="grid grid-cols-2 gap-1">
// // //                     {categories.map((cat) => (
// // //                       <Link
// // //                         key={cat.slug}
// // //                         to={`/products/${cat.slug}`}
// // //                         onClick={() => setOpen(false)}
// // //                         className="rounded-lg px-3 py-2 text-[13px] normal-case text-[#6b6355] hover:bg-gold-soft hover:text-[#a97e2b]"
// // //                       >
// // //                         {cat.name}
// // //                       </Link>
// // //                     ))}
// // //                   </div>
// // //                 </div>
// // //               </div>
// // //             ) : (
// // //               <NavLink
// // //                 key={c.to}
// // //                 to={c.to}
// // //                 end={c.to === '/'}
// // //                 onClick={() => setOpen(false)}
// // //                 className={({ isActive }) =>
// // //                   `border-b border-[#f1ece0] py-3 text-[14px] font-medium uppercase tracking-[1.5px] transition-colors ${
// // //                     isActive ? 'text-[#a97e2b]' : 'text-[#3a352d] hover:text-[#a97e2b]'
// // //                   }`
// // //                 }
// // //               >
// // //                 {c.name}
// // //               </NavLink>
// // //             )
// // //           )}

// // //           <div className="mt-3 flex items-center gap-6 text-[13px] font-medium text-[#3a352d]">
// // //             <Link to="/products" onClick={() => setOpen(false)} className="flex items-center gap-1.5">
// // //               <Search size={16} strokeWidth={1.75} /> Search
// // //             </Link>
// // //             {isAuth ? (
// // //               <button onClick={() => { logout(); setOpen(false) }} className="text-[#7a7266]">
// // //                 Hi, {user?.name?.split(' ')[0]} · Logout
// // //               </button>
// // //             ) : (
// // //               <>
// // //                 <Link to="/login" onClick={() => setOpen(false)}>Login</Link>
// // //                 <Link to="/register" onClick={() => setOpen(false)} className="text-[#a97e2b]">Sign Up</Link>
// // //               </>
// // //             )}
// // //           </div>
// // //         </div>
// // //       </div>
// // //     </header>
// // //   )
// // // }
// // import { Link, NavLink } from 'react-router-dom'
// // import { useCart } from '../../context/CartContext'
// // import { useAuth } from '../../context/AuthContext'
// // import { Search, ShoppingBag, Menu, X, ChevronDown } from 'lucide-react'
// // import { useState } from 'react'
// // import { CATEGORIES } from '../../utils/constants'
// // import { useCategories, useSiteContent } from '../../utils/apiHooks'

// // const navLinks = [
// //   { name: 'Home', to: '/' },
// //   { name: 'Shop', to: '/products' },
// //   { name: 'About', to: '/about' },
// //   { name: 'Contact', to: '/contact' },
// // ]

// // const FALLBACK_LOGO = '/images/mainLogo.png'

// // export default function Navbar() {
// //   const { count } = useCart()
// //   const { isAuth, user, logout } = useAuth()
// //   const [open, setOpen] = useState(false)
// //   const [shopOpen, setShopOpen] = useState(false)
// //   const [mobileShopOpen, setMobileShopOpen] = useState(false)
// //   const { categories } = useCategories(CATEGORIES)
// //   const { content } = useSiteContent()
// //   const logo = content.logoUrl || FALLBACK_LOGO

// //   return (
// //     <header className="sticky top-0 z-50  bg-gradient-to-r from-[#2E6B4F] via-[#1F5A3D] to-[#123524]">

// //       {/* Announcement strip */}
// //       <div className="bg-[#161311] py-[7px] text-center text-[11px] font-medium tracking-[2.5px] text-[#e6c98b]">
// //         FREE INSURED SHIPPING&nbsp;&nbsp;·&nbsp;&nbsp;LIFETIME EXCHANGE&nbsp;&nbsp;·&nbsp;&nbsp;BIS HALLMARKED
// //       </div>

// //       {/* ============================================================ */}
// //       {/* DESKTOP / TABLET HEADER (lg and up)                           */}
// //       {/* ============================================================ */}
// //       <nav className="container-oria relative hidden h-[86px] items-center justify-between gap-6 lg:flex">

// //         {/* Logo */}
// //         <Link
// //           to="/"
// //           className="relative z-10 flex h-full w-36 shrink-0 items-center overflow-visible sm:w-40 lg:w-64"
// //         >
// //           <img
// //             src={logo}
// //             alt="Oira Jewels"
// //             width="130" height="120"
// //             fetchpriority="high"
// //             className="pointer-events-none absolute left-0 top-1/2 h-32 w-auto -translate-y-1/2 object-contain  transition-transform duration-500 sm:h-36 lg:h-20"
// //           />
// //         </Link>

// //         {/* Center Nav Links */}
// //         <div className="flex flex-1 items-center justify-center gap-10 text-[13.5px] font-bold uppercase tracking-[1.5px] text-white">
// //           {navLinks.map((c) =>
// //             c.name === 'Shop' ? (
// //               <div
// //                 key={c.to}
// //                 className="relative"
// //                 onMouseEnter={() => setShopOpen(true)}
// //                 onMouseLeave={() => setShopOpen(false)}
// //               >
// //                 <NavLink
// //                   to={c.to}
// //                   className={({ isActive }) =>
// //                     `group relative flex items-center gap-1 py-2 transition-colors duration-300 ${
// //                       isActive ? 'text-[#a97e2b]' : 'hover:text-[#a97e2b]'
// //                     }`
// //                   }
// //                 >
// //                   {c.name}
// //                   <ChevronDown size={13} className={`transition-transform duration-300 ${shopOpen ? 'rotate-180' : ''}`} />
// //                 </NavLink>

// //                 {/* Dropdown */}
// //                 <div
// //                   className={`absolute left-1/2 top-full z-20 w-64 -translate-x-1/2 rounded-2xl border border-[#e9e1cf] bg-white p-3 shadow-lux-lg transition-all duration-200 ${
// //                     shopOpen ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-2 opacity-0'
// //                   }`}
// //                 >
// //                   <div className="grid grid-cols-2 gap-1">
// //                     {categories.map((cat) => (
// //                       <Link
// //                         key={cat.slug}
// //                         to={`/products/${cat.slug}`}
// //                         className="rounded-xl px-3 py-2.5 text-left text-[12.5px] normal-case tracking-normal text-[#3a352d] transition-colors hover:bg-gold-soft hover:text-[#a97e2b]"
// //                       >
// //                         {cat.name}
// //                       </Link>
// //                     ))}
// //                   </div>
// //                   <Link
// //                     to="/products"
// //                     className="mt-2 block rounded-xl bg-[#161311] px-3 py-2.5 text-center text-[12px] normal-case tracking-normal text-[#e6c98b] transition-colors hover:bg-[#2a2a2a]"
// //                   >
// //                     View All Jewellery →
// //                   </Link>
// //                 </div>
// //               </div>
// //             ) : (
// //               <NavLink
// //                 key={c.to}
// //                 to={c.to}
// //                 end={c.to === '/'}
// //                 className={({ isActive }) =>
// //                   `group relative py-2 transition-colors duration-300 ${
// //                     isActive ? 'text-[#a97e2b]' : 'hover:text-[#a97e2b]'
// //                   }`
// //                 }
// //               >
// //                 {({ isActive }) => (
// //                   <>
// //                     {c.name}
// //                     <span
// //                       className={`pointer-events-none absolute -bottom-[1px] left-0 h-[1.5px] bg-gradient-to-r from-[#c8a24d] to-[#8f6a24] transition-all duration-300 ${
// //                         isActive ? 'w-full' : 'w-0 group-hover:w-full'
// //                       }`}
// //                     />
// //                   </>
// //                 )}
// //               </NavLink>
// //             )
// //           )}
// //         </div>

// //         {/* Right actions */}
// //         <div className="flex shrink-0 items-center gap-5 text-[13px] font-medium text-white">

// //           <Link
// //             to="/products"
// //             className="flex items-center gap-1.5 font-bold transition-colors duration-300 hover:text-[#a97e2b]"
// //           >
// //             <Search size={17} strokeWidth={1.75} />
// //             <span className="hidden xl:inline">Search</span>
// //           </Link>

// //           <Link
// //             to="/cart"
// //             className="flex items-center gap-1.5 transition-colors duration-300 hover:text-[#a97e2b]"
// //           >
// //             <span className="relative">
// //               <ShoppingBag size={19} strokeWidth={1.75} />
// //               {count > 0 && (
// //                 <span className="absolute -right-1.5 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#a97e2b] text-[9px] font-semibold text-white">
// //                   {count}
// //                 </span>
// //               )}
// //             </span>
// //           </Link>

// //           {isAuth ? (
// //             <button
// //               onClick={logout}
// //               className="text-[#7a7266] transition-colors duration-300 hover:text-[#161311]"
// //             >
// //               Hi, {user?.name?.split(' ')[0]}
// //             </button>
// //           ) : (
// //             <Link
// //               to="/login"
// //               className="font-bold transition-colors duration-300 hover:text-[#a97e2b]"
// //             >
// //               Login
// //             </Link>
// //           )}
// //         </div>
// //       </nav>

// //       {/* ============================================================ */}
// //       {/* MOBILE HEADER (below lg) — hamburger | centered logo | icons */}
// //       {/* ============================================================ */}
// //       <div className="container-oria relative flex h-[86px] items-center justify-between lg:hidden">

// //         <button
// //           aria-label="Toggle menu"
// //           className="flex h-9 w-9 items-center justify-center text-white"
// //           onClick={() => setOpen(!open)}
// //         >
// //           {open ? <X size={22} /> : <Menu size={22} />}
// //         </button>

// //         <Link
// //           to="/"
// //           className="pointer-events-auto absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
// //         >
// //           <img
// //             src={logo}
// //             alt="Oira Jewels"
// //             width="110" height="100"
// //             fetchpriority="high"
// //             className="h-16 w-auto object-contain drop-shadow-[0_6px_14px_rgba(190,150,60,0.28)]"
// //           />
// //         </Link>

// //         <div className="flex items-center gap-4 text-white">
// //           <Link to="/products" aria-label="Search">
// //             <Search size={20} strokeWidth={1.75} />
// //           </Link>
// //           <Link to="/cart" aria-label="Cart" className="relative">
// //             <ShoppingBag size={20} strokeWidth={1.75} />
// //             {count > 0 && (
// //               <span className="absolute -right-1.5 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#a97e2b] text-[9px] font-semibold text-white">
// //                 {count}
// //               </span>
// //             )}
// //           </Link>
// //         </div>
// //       </div>

// //       {/* Thin gold hairline under the whole header */}
// //       <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#c8a24d] to-transparent opacity-70" />

// //       {/* ============ Mobile menu (slide-down panel) ============ */}
// //       <div
// //         className={`overflow-hidden  bg-white transition-[max-height] duration-400 ease-in-out lg:hidden ${
// //           open ? 'max-h-[720px]' : 'max-h-0'
// //         }`}
// //       >
// //         <div className="flex flex-col gap-1 px-6 py-5">
// //           {navLinks.map((c) =>
// //             c.name === 'Shop' ? (
// //               <div key={c.to} className="border-b border-[#f1ece0]">
// //                 <div className="flex items-center justify-between py-3">
// //                   <NavLink
// //                     to={c.to}
// //                     onClick={() => setOpen(false)}
// //                     className={({ isActive }) =>
// //                       `text-[14px] font-medium uppercase tracking-[1.5px] transition-colors ${
// //                         isActive ? 'text-[#a97e2b]' : 'text-[#3a352d] hover:text-[#a97e2b]'
// //                       }`
// //                     }
// //                   >
// //                     {c.name}
// //                   </NavLink>
// //                   <button
// //                     aria-label="Toggle shop categories"
// //                     onClick={() => setMobileShopOpen(!mobileShopOpen)}
// //                     className="p-1 text-[#3a352d]"
// //                   >
// //                     <ChevronDown size={18} className={`transition-transform duration-300 ${mobileShopOpen ? 'rotate-180' : ''}`} />
// //                   </button>
// //                 </div>
// //                 <div className={`overflow-hidden transition-[max-height] duration-300 ${mobileShopOpen ? 'max-h-96 pb-3' : 'max-h-0'}`}>
// //                   <div className="grid grid-cols-2 gap-1">
// //                     {categories.map((cat) => (
// //                       <Link
// //                         key={cat.slug}
// //                         to={`/products/${cat.slug}`}
// //                         onClick={() => setOpen(false)}
// //                         className="rounded-lg px-3 py-2 text-[13px] normal-case text-[#6b6355] hover:bg-gold-soft hover:text-[#a97e2b]"
// //                       >
// //                         {cat.name}
// //                       </Link>
// //                     ))}
// //                   </div>
// //                 </div>
// //               </div>
// //             ) : (
// //               <NavLink
// //                 key={c.to}
// //                 to={c.to}
// //                 end={c.to === '/'}
// //                 onClick={() => setOpen(false)}
// //                 className={({ isActive }) =>
// //                   `border-b border-[#f1ece0] py-3 text-[14px] font-medium uppercase tracking-[1.5px] transition-colors ${
// //                     isActive ? 'text-[#a97e2b]' : 'text-[#3a352d] hover:text-[#a97e2b]'
// //                   }`
// //                 }
// //               >
// //                 {c.name}
// //               </NavLink>
// //             )
// //           )}

// //           <div className="mt-3 flex items-center gap-6 text-[13px] font-medium text-[#3a352d]">
// //             {isAuth ? (
// //               <button onClick={() => { logout(); setOpen(false) }} className="text-[#7a7266]">
// //                 Hi, {user?.name?.split(' ')[0]} · Logout
// //               </button>
// //             ) : (
// //               <>
// //                 <Link to="/login" onClick={() => setOpen(false)}>Login</Link>
// //                 <Link to="/register" onClick={() => setOpen(false)} className="text-[#a97e2b]">Sign Up</Link>
// //               </>
// //             )}
// //           </div>
// //         </div>
// //       </div>
// //     </header>
// //   )
// // }
// import { Link, NavLink } from 'react-router-dom'
// import { useCart } from '../../context/CartContext'
// import { useAuth } from '../../context/AuthContext'
// import { Search, ShoppingBag, Menu, X, ChevronDown } from 'lucide-react'
// import { useState } from 'react'
// import { CATEGORIES } from '../../utils/constants'
// import { useCategories, useSiteContent } from '../../utils/apiHooks'

// const navLinks = [
//   { name: 'Home', to: '/' },
//   { name: 'Shop', to: '/products' },
//   { name: 'About', to: '/about' },
//   { name: 'Contact', to: '/contact' },
// ]

// const FALLBACK_LOGO = '/images/mainLogo.png'

// // Brand green (#123524) darkened ~20% so the header reads as near-black
// // while still carrying the brand's green identity instead of flat black.
// const NAV_BG = '#0e2a1d'
// const NAV_BG_DARKER = '#081a11'
// const NAV_BG_HOVER = '#163a27'

// export default function Navbar() {
//   const { count } = useCart()
//   const { isAuth, user, logout } = useAuth()
//   const [open, setOpen] = useState(false)
//   const [shopOpen, setShopOpen] = useState(false)
//   const [mobileShopOpen, setMobileShopOpen] = useState(false)
//   const { categories } = useCategories(CATEGORIES)
//   const { content } = useSiteContent()
//   const logo = content.logoUrl || FALLBACK_LOGO

//   return (
//     <header className="sticky top-0 z-50 backdrop-blur-md" style={{ backgroundColor: NAV_BG }}>

//       {/* Announcement strip */}
//       <div
//         className="py-[6px] text-center text-[10.5px] font-medium tracking-[2.5px] text-[#e6c98b]"
//         style={{ backgroundColor: NAV_BG_DARKER }}
//       >
//         FREE INSURED SHIPPING&nbsp;&nbsp;·&nbsp;&nbsp;LIFETIME EXCHANGE&nbsp;&nbsp;·&nbsp;&nbsp;BIS HALLMARKED
//       </div>

//       {/* ============================================================ */}
//       {/* DESKTOP / TABLET HEADER (lg and up) — scaled ~20% tighter      */}
//       {/* ============================================================ */}
//       <nav className="container-oria relative hidden h-[69px] items-center justify-between gap-6 lg:flex">

//         {/* Logo */}
//         <Link
//           to="/"
//           className="relative z-10 flex h-full w-32 shrink-0 items-center overflow-visible lg:w-52"
//         >
//           <img
//             src={logo}
//             alt="Oira Jewels"
//             width="104" height="96"
//             fetchpriority="high"
//             className="pointer-events-none absolute left-0 top-1/2 h-16 w-auto -translate-y-1/2 object-contain transition-transform duration-500"
//           />
//         </Link>

//         {/* Center Nav Links */}
//         <div className="flex flex-1 items-center justify-center gap-8 text-[12px] font-bold uppercase tracking-[1.5px] text-white">
//           {navLinks.map((c) =>
//             c.name === 'Shop' ? (
//               <div
//                 key={c.to}
//                 className="relative"
//                 onMouseEnter={() => setShopOpen(true)}
//                 onMouseLeave={() => setShopOpen(false)}
//               >
//                 <NavLink
//                   to={c.to}
//                   className={({ isActive }) =>
//                     `group relative flex items-center gap-1 py-2 transition-colors duration-300 ${
//                       isActive ? 'text-[#a97e2b]' : 'hover:text-[#a97e2b]'
//                     }`
//                   }
//                 >
//                   {c.name}
//                   <ChevronDown size={12} className={`transition-transform duration-300 ${shopOpen ? 'rotate-180' : ''}`} />
//                 </NavLink>

//                 {/* Dropdown */}
//                 <div
//                   className={`absolute left-1/2 top-full z-20 w-56 -translate-x-1/2 rounded-2xl border border-[#e9e1cf] bg-white p-3 shadow-lux-lg transition-all duration-200 ${
//                     shopOpen ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-2 opacity-0'
//                   }`}
//                 >
//                   <div className="grid grid-cols-2 gap-1">
//                     {categories.map((cat) => (
//                       <Link
//                         key={cat.slug}
//                         to={`/products/${cat.slug}`}
//                         className="rounded-xl px-3 py-2 text-left text-[12px] normal-case tracking-normal text-[#3a352d] transition-colors hover:bg-gold-soft hover:text-[#a97e2b]"
//                       >
//                         {cat.name}
//                       </Link>
//                     ))}
//                   </div>
//                   <Link
//                     to="/products"
//                     className="mt-2 block rounded-xl px-3 py-2 text-center text-[11px] normal-case tracking-normal text-[#e6c98b] transition-colors"
//                     style={{ backgroundColor: NAV_BG }}
//                     onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = NAV_BG_HOVER)}
//                     onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = NAV_BG)}
//                   >
//                     View All Jewellery →
//                   </Link>
//                 </div>
//               </div>
//             ) : (
//               <NavLink
//                 key={c.to}
//                 to={c.to}
//                 end={c.to === '/'}
//                 className={({ isActive }) =>
//                   `group relative py-2 transition-colors duration-300 ${
//                     isActive ? 'text-[#a97e2b]' : 'hover:text-[#a97e2b]'
//                   }`
//                 }
//               >
//                 {({ isActive }) => (
//                   <>
//                     {c.name}
//                     <span
//                       className={`pointer-events-none absolute -bottom-[1px] left-0 h-[1.5px] bg-gradient-to-r from-[#c8a24d] to-[#8f6a24] transition-all duration-300 ${
//                         isActive ? 'w-full' : 'w-0 group-hover:w-full'
//                       }`}
//                     />
//                   </>
//                 )}
//               </NavLink>
//             )
//           )}
//         </div>

//         {/* Right actions */}
//         <div className="flex shrink-0 items-center gap-6 text-[12px] font-medium text-white">

//           <Link
//             to="/products"
//             className="flex items-center gap-1.5 font-bold transition-colors duration-300 hover:text-[#a97e2b]"
//           >
//             <Search size={14} strokeWidth={1.75} />
//             <span className="hidden xl:inline">Search</span>
//           </Link>

//           <Link
//             to="/cart"
//             className="flex items-center gap-1.5 transition-colors duration-300 hover:text-[#a97e2b]"
//           >
//             <span className="relative">
//               <ShoppingBag size={16} strokeWidth={1.75} />
//               {count > 0 && (
//                 <span className="absolute -right-1.5 -top-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#a97e2b] text-[8px] font-semibold text-white">
//                   {count}
//                 </span>
//               )}
//             </span>
//           </Link>

//           {isAuth ? (
//             <button
//               onClick={logout}
//               className="text-[#c7c2b6] transition-colors duration-300 hover:text-white"
//             >
//               Hi, {user?.name?.split(' ')[0]}
//             </button>
//           ) : (
//             <Link
//               to="/login"
//               className="font-bold transition-colors duration-300 hover:text-[#a97e2b]"
//             >
//               Login
//             </Link>
//           )}
//         </div>
//       </nav>

//       {/* ============================================================ */}
//       {/* MOBILE HEADER (below lg) — hamburger | centered logo | icons  */}
//       {/* (Left at original size — the 20% reduction applies to desktop */}
//       {/* only, mobile is already tuned for small screens.)             */}
//       {/* ============================================================ */}
//       <div className="container-oria relative flex h-[86px] items-center justify-between lg:hidden">

//         <button
//           aria-label="Toggle menu"
//           className="flex h-9 w-9 items-center justify-center text-white"
//           onClick={() => setOpen(!open)}
//         >
//           {open ? <X size={22} /> : <Menu size={22} />}
//         </button>

//         <Link
//           to="/"
//           className="pointer-events-auto absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
//         >
//           <img
//             src={logo}
//             alt="Oira Jewels"
//             width="110" height="100"
//             fetchpriority="high"
//             className="h-16 w-auto object-contain drop-shadow-[0_6px_14px_rgba(190,150,60,0.28)]"
//           />
//         </Link>

//         <div className="flex items-center gap-4 text-white">
//           <Link to="/products" aria-label="Search">
//             <Search size={20} strokeWidth={1.75} />
//           </Link>
//           <Link to="/cart" aria-label="Cart" className="relative">
//             <ShoppingBag size={20} strokeWidth={1.75} />
//             {count > 0 && (
//               <span className="absolute -right-1.5 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#a97e2b] text-[9px] font-semibold text-white">
//                 {count}
//               </span>
//             )}
//           </Link>
//         </div>
//       </div>

//       {/* Thin gold hairline under the whole header */}
//       <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#c8a24d] to-transparent opacity-70" />

//       {/* ============ Mobile menu (slide-down panel) ============ */}
//       <div
//         className={`overflow-hidden bg-white transition-[max-height] duration-400 ease-in-out lg:hidden ${
//           open ? 'max-h-[720px]' : 'max-h-0'
//         }`}
//       >
//         <div className="flex flex-col gap-1 px-6 py-5">
//           {navLinks.map((c) =>
//             c.name === 'Shop' ? (
//               <div key={c.to} className="border-b border-[#f1ece0]">
//                 <div className="flex items-center justify-between py-3">
//                   <NavLink
//                     to={c.to}
//                     onClick={() => setOpen(false)}
//                     className={({ isActive }) =>
//                       `text-[14px] font-medium uppercase tracking-[1.5px] transition-colors ${
//                         isActive ? 'text-[#a97e2b]' : 'text-[#3a352d] hover:text-[#a97e2b]'
//                       }`
//                     }
//                   >
//                     {c.name}
//                   </NavLink>
//                   <button
//                     aria-label="Toggle shop categories"
//                     onClick={() => setMobileShopOpen(!mobileShopOpen)}
//                     className="p-1 text-[#3a352d]"
//                   >
//                     <ChevronDown size={18} className={`transition-transform duration-300 ${mobileShopOpen ? 'rotate-180' : ''}`} />
//                   </button>
//                 </div>
//                 <div className={`overflow-hidden transition-[max-height] duration-300 ${mobileShopOpen ? 'max-h-96 pb-3' : 'max-h-0'}`}>
//                   <div className="grid grid-cols-2 gap-1">
//                     {categories.map((cat) => (
//                       <Link
//                         key={cat.slug}
//                         to={`/products/${cat.slug}`}
//                         onClick={() => setOpen(false)}
//                         className="rounded-lg px-3 py-2 text-[13px] normal-case text-[#6b6355] hover:bg-gold-soft hover:text-[#a97e2b]"
//                       >
//                         {cat.name}
//                       </Link>
//                     ))}
//                   </div>
//                 </div>
//               </div>
//             ) : (
//               <NavLink
//                 key={c.to}
//                 to={c.to}
//                 end={c.to === '/'}
//                 onClick={() => setOpen(false)}
//                 className={({ isActive }) =>
//                   `border-b border-[#f1ece0] py-3 text-[14px] font-medium uppercase tracking-[1.5px] transition-colors ${
//                     isActive ? 'text-[#a97e2b]' : 'text-[#3a352d] hover:text-[#a97e2b]'
//                   }`
//                 }
//               >
//                 {c.name}
//               </NavLink>
//             )
//           )}

//           <div className="mt-3 flex items-center gap-6 text-[13px] font-medium text-[#3a352d]">
//             {isAuth ? (
//               <button onClick={() => { logout(); setOpen(false) }} className="text-[#7a7266]">
//                 Hi, {user?.name?.split(' ')[0]} · Logout
//               </button>
//             ) : (
//               <>
//                 <Link to="/login" onClick={() => setOpen(false)}>Login</Link>
//                 <Link to="/register" onClick={() => setOpen(false)} className="text-[#a97e2b]">Sign Up</Link>
//               </>
//             )}
//           </div>
//         </div>
//       </div>
//     </header>
//   )
// }

import { Link, NavLink } from 'react-router-dom'
import { useCart } from '../../context/CartContext'
import { useAuth } from '../../context/AuthContext'
import { Search, ShoppingBag, Menu, X, ChevronDown, Heart, Truck, RotateCcw, Award, User } from 'lucide-react'
import { useState } from 'react'
import { CATEGORIES } from '../../utils/constants'
import { useCategories, useSiteContent } from '../../utils/apiHooks'

const navLinks = [
  { name: 'Home', to: '/' },
  { name: 'Shop', to: '/products' },
  { name: 'About', to: '/about' },
  { name: 'Contact', to: '/contact' },
]

const FALLBACK_LOGO = '/images/mainLogo.png'

// Brand green (#123524) darkened ~20% so the header reads as near-black
// while still carrying the brand's green identity instead of flat black.
const NAV_BG = '#0e2a1d'
const NAV_BG_DARKER = '#081a11'
const NAV_BG_HOVER = '#163a27'

const ANNOUNCEMENTS = [
  { icon: Truck, text: 'Free Insured Shipping All Over India' },
  { icon: RotateCcw, text: 'Lifetime Exchange' },
  { icon: Award, text: 'BIS Hallmarked Jewellery' },
  { icon: Heart, text: 'Handcrafted With Love' },
]

export default function Navbar() {
  const { count } = useCart()
  const { isAuth, user, logout } = useAuth()
  const [open, setOpen] = useState(false)
  const [shopOpen, setShopOpen] = useState(false)
  const [mobileShopOpen, setMobileShopOpen] = useState(false)
  const { categories } = useCategories(CATEGORIES)
  const { content } = useSiteContent()
  const logo = content.logoUrl || FALLBACK_LOGO

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md" style={{ backgroundColor: NAV_BG }}>

      {/* ============================================================ */}
      {/* Announcement strip — 4 items with icons, scrolls on mobile     */}
      {/* ============================================================ */}
      <div
        className="overflow-x-auto [&::-webkit-scrollbar]:hidden"
        style={{ backgroundColor: NAV_BG_DARKER, scrollbarWidth: 'none' }}
      >
        <div className="container-oria flex min-w-max items-center justify-start gap-8 py-2.5 sm:min-w-0 sm:justify-between sm:gap-4">
          {ANNOUNCEMENTS.map(({ icon: Icon, text }) => (
            <span
              key={text}
              className="flex shrink-0 items-center gap-2 text-[10.5px] font-medium tracking-[0.5px] text-[#e6c98b] sm:text-[11.5px]"
            >
              <Icon size={13} className="shrink-0 text-yellow-500" />
              {text}
            </span>
          ))}
        </div>
      </div>

      {/* ============================================================ */}
      {/* DESKTOP / TABLET HEADER (lg and up)                           */}
      {/* ============================================================ */}
      <nav className="container-oria relative hidden h-[78px] items-center justify-between gap-4 lg:flex">

        {/* Logo */}
        <Link
          to="/"
          className="relative z-10 flex h-full w-32 shrink-0 items-center overflow-visible lg:w-48"
        >
          <img
            src={logo}
            alt="Oira Jewels"
            width="104" height="96"
            fetchpriority="high"
            className="pointer-events-none absolute left-0 top-1/2 h-16 w-auto -translate-y-1/2 object-contain transition-transform duration-500"
          />
        </Link>

        {/* Center Nav Links */}
        <div className="flex flex-1 items-center justify-center gap-8 text-[12px] font-bold uppercase tracking-[1.5px] text-white">
          {navLinks.map((c) =>
            c.name === 'Shop' ? (
              <div
                key={c.to}
                className="relative"
                onMouseEnter={() => setShopOpen(true)}
                onMouseLeave={() => setShopOpen(false)}
              >
                <NavLink
                  to={c.to}
                  className={({ isActive }) =>
                    `group relative flex items-center gap-1 py-2 transition-colors duration-300 ${
                      isActive ? 'text-[#a97e2b]' : 'hover:text-[#a97e2b]'
                    }`
                  }
                >
                  {c.name}
                  <ChevronDown size={12} className={`transition-transform duration-300 ${shopOpen ? 'rotate-180' : ''}`} />
                </NavLink>

                {/* Dropdown */}
                <div
                  className={`absolute left-1/2 top-full z-20 w-56 -translate-x-1/2 rounded-2xl border border-[#e9e1cf] bg-white p-3 shadow-lux-lg transition-all duration-200 ${
                    shopOpen ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-2 opacity-0'
                  }`}
                >
                  <div className="grid grid-cols-2 gap-1">
                    {categories.map((cat) => (
                      <Link
                        key={cat.slug}
                        to={`/products/${cat.slug}`}
                        className="rounded-xl px-3 py-2 text-left text-[12px] normal-case tracking-normal text-[#3a352d] transition-colors hover:bg-gold-soft hover:text-[#a97e2b]"
                      >
                        {cat.name}
                      </Link>
                    ))}
                  </div>
                  <Link
                    to="/products"
                    className="mt-2 block rounded-xl px-3 py-2 text-center text-[11px] normal-case tracking-normal text-[#e6c98b] transition-colors"
                    style={{ backgroundColor: NAV_BG }}
                    onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = NAV_BG_HOVER)}
                    onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = NAV_BG)}
                  >
                    View All Jewellery →
                  </Link>
                </div>
              </div>
            ) : (
              <NavLink
                key={c.to}
                to={c.to}
                end={c.to === '/'}
                className={({ isActive }) =>
                  `group relative py-2 transition-colors duration-300 ${
                    isActive ? 'text-[#a97e2b]' : 'hover:text-[#a97e2b]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {c.name}
                    <span
                      className={`pointer-events-none absolute -bottom-[1px] left-0 h-[1.5px] bg-gradient-to-r from-[#c8a24d] to-[#8f6a24] transition-all duration-300 ${
                        isActive ? 'w-full' : 'w-0 group-hover:w-full'
                      }`}
                    />
                  </>
                )}
              </NavLink>
            )
          )}
        </div>

        {/* Right actions */}
        <div className="flex shrink-0 items-center gap-5 text-[12px] font-medium text-white">

          {/* Search — full input on xl+, icon-only on lg */}
          <div className="relative hidden xl:block">
            <input
              type="text"
              placeholder="Search jewellery..."
              className="w-52 rounded-full border border-white/15 bg-white/5 py-2 pl-4 pr-9 text-[12px] text-white placeholder:text-white/40 outline-none transition-colors focus:border-yellow-500/50 focus:bg-white/10"
            />
            <Search size={14} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-white/50" />
          </div>

          <Link
            to="/products"
            aria-label="Search"
            className="flex items-center transition-colors duration-300 hover:text-[#a97e2b] xl:hidden"
          >
            <Search size={17} strokeWidth={1.75} />
          </Link>

          {/* Wishlist */}
          <Link
            to="/wishlist"
            aria-label="Wishlist"
            className="relative flex items-center transition-colors duration-300 hover:text-[#a97e2b]"
          >
            <Heart size={17} strokeWidth={1.75} />
            <span className="absolute -right-1.5 -top-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#a97e2b] text-[8px] font-semibold text-white">
              0
            </span>
          </Link>

          {/* Cart */}
          <Link
            to="/cart"
            aria-label="Cart"
            className="relative flex items-center transition-colors duration-300 hover:text-[#a97e2b]"
          >
            <ShoppingBag size={17} strokeWidth={1.75} />
            {count > 0 && (
              <span className="absolute -right-1.5 -top-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#a97e2b] text-[8px] font-semibold text-white">
                {count}
              </span>
            )}
          </Link>

          {isAuth ? (
            <button
              onClick={logout}
              className="flex items-center gap-1.5 text-[#c7c2b6] transition-colors duration-300 hover:text-white"
            >
              <User size={16} strokeWidth={1.75} />
              Hi, {user?.name?.split(' ')[0]}
            </button>
          ) : (
            <Link
              to="/login"
              className="flex items-center gap-1.5 font-bold uppercase tracking-[1px] transition-colors duration-300 hover:text-[#a97e2b]"
            >
              <User size={16} strokeWidth={1.75} />
              Login
            </Link>
          )}
        </div>
      </nav>

      {/* ============================================================ */}
      {/* MOBILE HEADER (below lg) — hamburger | centered logo | icons  */}
      {/* ============================================================ */}
      <div className="container-oria relative flex h-[78px] items-center justify-between lg:hidden">

        <button
          aria-label="Toggle menu"
          className="flex h-9 w-9 items-center justify-center text-white"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>

        <Link
          to="/"
          className="pointer-events-auto absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
        >
          <img
            src={logo}
            alt="Oira Jewels"
            width="110" height="100"
            fetchpriority="high"
            className="h-14 w-auto object-contain drop-shadow-[0_6px_14px_rgba(190,150,60,0.28)]"
          />
        </Link>

        <div className="flex items-center gap-3.5 text-white sm:gap-4">
          <Link to="/products" aria-label="Search">
            <Search size={19} strokeWidth={1.75} />
          </Link>
          <Link to="/wishlist" aria-label="Wishlist" className="relative">
            <Heart size={19} strokeWidth={1.75} />
            <span className="absolute -right-1.5 -top-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#a97e2b] text-[8px] font-semibold text-white">
              0
            </span>
          </Link>
          <Link to="/cart" aria-label="Cart" className="relative">
            <ShoppingBag size={19} strokeWidth={1.75} />
            {count > 0 && (
              <span className="absolute -right-1.5 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#a97e2b] text-[9px] font-semibold text-white">
                {count}
              </span>
            )}
          </Link>
        </div>
      </div>

      {/* Thin gold hairline under the whole header */}
      <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#c8a24d] to-transparent opacity-70" />

      {/* ============ Mobile menu (slide-down panel) ============ */}
      <div
        className={`overflow-hidden bg-white transition-[max-height] duration-400 ease-in-out lg:hidden ${
          open ? 'max-h-[720px]' : 'max-h-0'
        }`}
      >
        <div className="flex flex-col gap-1 px-6 py-5">
          {navLinks.map((c) =>
            c.name === 'Shop' ? (
              <div key={c.to} className="border-b border-[#f1ece0]">
                <div className="flex items-center justify-between py-3">
                  <NavLink
                    to={c.to}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      `text-[14px] font-medium uppercase tracking-[1.5px] transition-colors ${
                        isActive ? 'text-[#a97e2b]' : 'text-[#3a352d] hover:text-[#a97e2b]'
                      }`
                    }
                  >
                    {c.name}
                  </NavLink>
                  <button
                    aria-label="Toggle shop categories"
                    onClick={() => setMobileShopOpen(!mobileShopOpen)}
                    className="p-1 text-[#3a352d]"
                  >
                    <ChevronDown size={18} className={`transition-transform duration-300 ${mobileShopOpen ? 'rotate-180' : ''}`} />
                  </button>
                </div>
                <div className={`overflow-hidden transition-[max-height] duration-300 ${mobileShopOpen ? 'max-h-96 pb-3' : 'max-h-0'}`}>
                  <div className="grid grid-cols-2 gap-1">
                    {categories.map((cat) => (
                      <Link
                        key={cat.slug}
                        to={`/products/${cat.slug}`}
                        onClick={() => setOpen(false)}
                        className="rounded-lg px-3 py-2 text-[13px] normal-case text-[#6b6355] hover:bg-gold-soft hover:text-[#a97e2b]"
                      >
                        {cat.name}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <NavLink
                key={c.to}
                to={c.to}
                end={c.to === '/'}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `border-b border-[#f1ece0] py-3 text-[14px] font-medium uppercase tracking-[1.5px] transition-colors ${
                    isActive ? 'text-[#a97e2b]' : 'text-[#3a352d] hover:text-[#a97e2b]'
                  }`
                }
              >
                {c.name}
              </NavLink>
            )
          )}

          <div className="mt-3 flex items-center gap-6 text-[13px] font-medium text-[#3a352d]">
            {isAuth ? (
              <button onClick={() => { logout(); setOpen(false) }} className="text-[#7a7266]">
                Hi, {user?.name?.split(' ')[0]} · Logout
              </button>
            ) : (
              <>
                <Link to="/login" onClick={() => setOpen(false)}>Login</Link>
                <Link to="/register" onClick={() => setOpen(false)} className="text-[#a97e2b]">Sign Up</Link>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}