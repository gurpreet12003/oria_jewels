import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { CATEGORIES, PRODUCTS } from "../../utils/constants";
import { useCategories, useProducts } from "../../utils/apiHooks";
import { useCart } from "../../context/CartContext";
import { Heart, ChevronLeft, ChevronRight, ShoppingBag, ArrowRight, CheckCircle2 } from "lucide-react";
import { createPortal } from "react-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

// Show 8 cards on mobile, 10 on tablet/desktop — the last 2 are simply
// hidden below the `sm` breakpoint rather than maintaining two separate lists.
const MAX_DESKTOP = 10;
const MAX_MOBILE = 8;

export default function CategoryGrid() {
  const [activeCategory, setActiveCategory] = useState(null);
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const { addToCart } = useCart();
  const [addedId, setAddedId] = useState(null);
  const [addedProduct, setAddedProduct] = useState(null);
  const { categories: CATEGORIES_LIVE } = useCategories(CATEGORIES);
  const { products: PRODUCTS_LIVE } = useProducts({}, PRODUCTS);

  // Only show the first 5 categories, with no "All Products" tab.
  const allCategories = CATEGORIES_LIVE

  // Default to the first category once categories have loaded.
  useEffect(() => {
    if (!activeCategory && allCategories.length > 0) {
      setActiveCategory(allCategories[0].slug);
    }
  }, [allCategories, activeCategory]);

  const filteredProducts = activeCategory
    ? PRODUCTS_LIVE.filter((item) => item.category === activeCategory)
    : PRODUCTS_LIVE;

  const visibleProducts = filteredProducts.slice(0, MAX_DESKTOP);
  const hasMore = filteredProducts.length > MAX_MOBILE;

  const handleAdd = (product) => {
    addToCart({
      id: product.id,
      slug: product.slug,
      name: product.name,
      price: product.price,
      oldPrice: product.oldPrice,
      img: product.img,
    });
    setAddedId(product.id);
    setAddedProduct(product);
    setTimeout(() => setAddedId(null), 1500);
    setTimeout(() => setAddedProduct(null), 1800);
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#fffdf8] via-white to-[#faf7f2] py-10">

      {/* Decorative Background */}

      <div className="absolute -left-40 top-0 h-96 w-96 rounded-full bg-yellow-100/40 blur-[130px]" />

      <div className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-yellow-200/30 blur-[150px]" />

      {/* <div className="container-oria relative z-10 px-6 "> */}

      {/* ================= Heading ================= */}

      {/* <div className="mb-16 text-center">

          <span className="inline-block rounded-full border border-yellow-500/30 bg-yellow-50 px-5 py-2 text-xs font-semibold uppercase tracking-[4px] text-yellow-700">
            Explore Collection
          </span>

          <h2 className="mt-5 font-serif text-5xl font-bold text-gray-900">

            Shop By

            <span className="text-yellow-600">
              {" "}
              Category
            </span>

          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-gray-500 leading-7">

            Discover handcrafted artificial jewellery designed for
            weddings, festivals, parties and everyday elegance.

          </p>

        

          <div className="mt-8 flex justify-center items-center gap-3">

            <span className="h-px w-16 bg-yellow-300"></span>

            <div className="h-3 w-3 rotate-45 rounded-sm bg-yellow-500"></div>

            <span className="h-px w-16 bg-yellow-300"></span>

          </div>

        </div>

      </div> */}

      {/* ================= Category Swiper (full width, breaks out of container) ================= */}

      <div className="relative left-1/2 w-screen -translate-x-1/2 px-6 sm:px-12">

        {/* Prev Button */}

        <button
          ref={prevRef}
          aria-label="Previous categories"
          className="absolute left-1 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-gray-700 shadow-lg ring-1 ring-yellow-200 transition hover:bg-yellow-500 hover:text-white disabled:cursor-not-allowed disabled:opacity-30 sm:left-4 sm:flex"
        >
          <ChevronLeft size={20} />
        </button>

        {/* Next Button */}

        <button
          ref={nextRef}
          aria-label="Next categories"
          className="absolute right-1 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-gray-700 shadow-lg ring-1 ring-yellow-200 transition hover:bg-yellow-500 hover:text-white disabled:cursor-not-allowed disabled:opacity-30 sm:right-4 sm:flex"
        >
          <ChevronRight size={20} />
        </button>

        <Swiper
          modules={[Navigation]}
          onBeforeInit={(swiper) => {
            swiper.params.navigation.prevEl = prevRef.current;
            swiper.params.navigation.nextEl = nextRef.current;
          }}
          navigation={{
            prevEl: prevRef.current,
            nextEl: nextRef.current,
          }}
          slidesPerView="auto"
          spaceBetween={16}
          className="!px-4 !py-2 sm:!px-20"
          breakpoints={{
            640: { spaceBetween: 40 },
          }}
        >
          {allCategories.map((category) => (
            <SwiperSlide key={category.slug} className="!w-[104px] sm:!w-[104px]">
              <div
                onClick={() => setActiveCategory(category.slug)}
                className="group cursor-pointer text-center"
              >

                <div
               className={`relative mx-auto
h-[88px] w-[88px]

sm:h-[100px]
sm:w-[100px]

rounded-2xl
border-2
p-[3px]
transition-all duration-300

${
  activeCategory === category.slug
    ? "border-[#123524] shadow-lg scale-105"
    : "border-yellow-200 hover:border-[#123524] hover:scale-105"
}`}
                >

                  {category.img ? (
                    <div className="h-full w-full overflow-hidden rounded-xl bg-white">
                      <img
                        src={category.img}
                        alt={category.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-110 group-hover:rotate-2"
                      />
                    </div>
                  ) : (
                    <div className="flex h-full w-full items-center justify-center rounded-xl bg-white">
                      <span
                        className={`text-sm font-semibold sm:text-lg ${activeCategory === category.slug
                          ? "text-yellow-600"
                          : "text-gray-700"
                          }`}
                      >
                        {category.name?.charAt(0)}
                      </span>
                    </div>
                  )}

                </div>

                <p
                  className={`mt-2 text-[10px] font-semibold uppercase tracking-wide
transition-all duration-300
sm:mt-2
sm:text-[10px]
sm:tracking-wide

${activeCategory === category.slug
                      ? "text-[#123524]"
                      : "text-gray-600 group-hover:text-[#123524]"
                    }`}
                >
                  {category.name}
                </p>

                <div
                  className={`mx-auto mt-1.5 h-[2px] rounded-full bg-yellow-500 transition-all duration-500 sm:mt-2
                  ${activeCategory === category.slug
                      ? "w-6 sm:w-12"
                      : "w-0 group-hover:w-5 sm:group-hover:w-8"
                    }`}
                />

              </div>
            </SwiperSlide>
          ))}
        </Swiper>

      </div>

      <div className="container-oria relative z-10">

        {/* ================= Products Start ================= */}
        {/* Mobile: 2 compact columns. sm+: auto-fit 300–320px cards like before. */}

        <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-8 sm:[grid-template-columns:repeat(auto-fit,minmax(300px,320px))] sm:justify-center">

          {visibleProducts.map((product, idx) => {
            const discount = Math.round(
              ((product.oldPrice - product.price) / product.oldPrice) * 100
            );
            // Items 9 & 10 (index 8, 9) only show from the `sm` breakpoint up,
            // so mobile sees 8 cards and tablet/desktop sees up to 10.
            const mobileHideClass = idx >= MAX_MOBILE ? "hidden sm:block" : "";

            return (
              <div
                key={product.id}
                className={`group overflow-hidden rounded-2xl border border-yellow-100/60 bg-white shadow-md transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl sm:rounded-3xl sm:shadow-lg sm:hover:-translate-y-3 ${mobileHideClass}`}
              >
                {/* Image */}

                <div className="relative overflow-hidden">

                  {/* NEW Badge */}

                  <span className="absolute left-2 top-2 z-20 rounded-full bg-gradient-to-r from-yellow-500 to-yellow-600 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white shadow-lg sm:left-4 sm:top-4 sm:px-3 sm:py-1 sm:text-[11px]">
                    New
                  </span>

                  {/* Wishlist */}

                  <button
                    aria-label="Add to wishlist"
                    className="absolute right-2 top-2 z-20 flex h-7 w-7 items-center justify-center rounded-full bg-white/90 shadow-lg backdrop-blur transition hover:bg-yellow-500 hover:text-white sm:right-4 sm:top-4 sm:h-10 sm:w-10"
                  >
                    <Heart size={14} className="sm:hidden" />
                    <Heart size={18} className="hidden sm:block" />
                  </button>

                  <Link to={`/product/${product.slug}`}>
                    <img
                      src={product.img}
                      alt={product.name}
                      className="h-32 w-full object-cover transition duration-700 group-hover:scale-110 sm:h-60"
                    />
                  </Link>

                  {/* Gradient */}

                  <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/40 to-transparent sm:h-28"></div>

                </div>

                {/* Content */}

                <div className="p-2.5 sm:p-4">

                  <span className="hidden text-xs uppercase tracking-[3px] text-yellow-600 sm:inline">
                    Premium Collection
                  </span>

                  <Link to={`/product/${product.slug}`}>
                    <h3 className="mt-0.5 line-clamp-1 font-serif text-[12.5px] font-semibold text-gray-900 transition-colors group-hover:text-yellow-600 sm:mt-2 sm:text-lg">
                      {product.name}
                    </h3>
                  </Link>

                  <div className="mt-1.5 hidden items-center gap-1 text-yellow-500 sm:flex">
                    ★★★★★
                    <span className="ml-2 text-sm text-gray-400">
                      (124 Reviews)
                    </span>
                  </div>

                  <div className="mt-1.5 flex items-center justify-between sm:mt-5">

                    <div>

                      <p className="text-[10px] text-gray-400 line-through sm:text-sm">
                        ₹{product.oldPrice.toLocaleString("en-IN")}
                      </p>

                      <p className="text-sm font-bold text-yellow-600 sm:text-xl">
                        ₹{product.price.toLocaleString("en-IN")}
                      </p>

                    </div>

                    <span className="rounded-full bg-green-100 px-1.5 py-0.5 text-[9px] font-semibold text-green-700 sm:px-3 sm:py-1 sm:text-xs">
                      {discount}% OFF
                    </span>

                  </div>

                  {/* Buttons */}

                  <div className="mt-2.5 flex gap-1.5 sm:mt-6 sm:gap-3">
                    <Link
                      to={`/product/${product.slug}`}
                      className="flex flex-1 items-center justify-center h-11 rounded-full border border-transparent bg-[#123524] text-center text-[10.5px] font-semibold tracking-wide text-white transition-all duration-300 hover:scale-105 hover:border-[#123524] hover:shadow-[0_8px_20px_rgba(18,53,36,0.35)] sm:h-12 sm:text-sm"
                    >
                      View Details
                    </Link>

                    <button
                      onClick={() => handleAdd(product)}
                      aria-label="Add to cart"
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-yellow-500 text-yellow-600 transition duration-300 hover:bg-[#123524] hover:text-white sm:h-11 sm:w-11"
                    >
                      <ShoppingBag size={14} className="sm:hidden" />
                      <ShoppingBag size={19} className="hidden sm:block" />
                    </button>
                  </div>

                  {addedId === product.id && (
                    <p className="mt-2 text-center text-[10px] font-semibold uppercase tracking-wide text-green-700 sm:mt-3 sm:text-xs">
                      Added to Bag ✓
                    </p>
                  )}

                </div>
              </div>
            );
          })}
        </div>

        {/* View More → Shop (all products) */}
        {hasMore && (
          <div className="mt-14 flex justify-center">
            <Link
              to="/products"
              className="group inline-flex items-center gap-3 rounded-full border border-yellow-500 bg-white px-8 py-4 text-sm font-semibold uppercase tracking-[2px] text-yellow-700 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-yellow-500 hover:text-white"
            >
              View More
              <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        )}
      </div>

      {/* ================= Added to Cart toast (portal to <body>, fixed to viewport) ================= */}

      {typeof document !== "undefined" &&
        createPortal(
          <div
            className={`pointer-events-none fixed left-1/2 top-6 z-[9999] w-[calc(100%-2.5rem)] max-w-[360px] -translate-x-1/2 transition-all duration-500 ease-out sm:top-8 ${addedProduct
              ? "translate-y-0 opacity-100"
              : "-translate-y-8 opacity-0"
              }`}
          >
            {addedProduct && (
              <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[#123524] px-4 py-3.5 text-white shadow-2xl sm:px-5">

                <div className="h-11 w-11 shrink-0 overflow-hidden rounded-full border border-yellow-500/40 bg-white/10">
                  <img
                    src={addedProduct.img}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="min-w-0 flex-1 text-left">
                  <p className="flex items-center gap-1.5 text-[13px] font-semibold text-yellow-400">
                    <CheckCircle2 size={15} className="shrink-0" />
                    Added to Cart
                  </p>
                  <p className="mt-0.5 truncate text-xs text-white/70">
                    {addedProduct.name}
                  </p>
                </div>

                <ShoppingBag size={18} className="shrink-0 text-yellow-500" />

              </div>
            )}
          </div>,
          document.body
        )}

    </section>
  );
}