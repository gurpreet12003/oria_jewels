// import { Link } from "react-router-dom";
// import {
//   Heart,
//   Eye,
//   ShoppingBag,
//   Star,
//   Truck,
//   ShieldCheck,
// } from "lucide-react";
// import { useState, memo } from "react";
// import { useCart } from "../../context/CartContext";

// function ProductCard({ product }) {
//   const [liked, setLiked] = useState(false);
//   const [added, setAdded] = useState(false);
//   const { addToCart } = useCart();

//   const discount = Math.round(
//     ((product.oldPrice - product.price) / product.oldPrice) * 100
//   );

//   const handleAdd = (e) => {
//     e.preventDefault();
//     addToCart({
//       id: product.id,
//       slug: product.slug,
//       name: product.name,
//       price: product.price,
//       oldPrice: product.oldPrice,
//       img: product.img,
//     });
//     setAdded(true);
//     setTimeout(() => setAdded(false), 1500);
//   };

//   return (
//     <div className="group relative flex h-full w-full max-w-[400px] flex-col overflow-hidden rounded-[22px] sm:rounded-[30px] bg-white shadow-lg transition-all duration-500 hover:-translate-y-1 ">

//       {/* Border */}

//       <div className="pointer-events-none absolute inset-0 rounded-[22px] sm:rounded-[30px] border border-yellow-100"></div>

//       {/* Gold Shine */}

//       <div className="absolute -left-40 top-0 z-30 h-full w-24 -skew-x-12 bg-gradient-to-r from-transparent via-white/70 to-transparent opacity-0 transition-all duration-1000 group-hover:left-[130%] group-hover:opacity-100"></div>

//       {/* IMAGE */}

//       <div className="relative overflow-hidden">

//         {/* Sale Badge */}

//         <span className="absolute left-3 top-3 z-20 rounded-full bg-gradient-to-r from-red-500 to-pink-500 px-3 py-1 text-[10px] font-bold uppercase tracking-[1.5px] text-white shadow-lg sm:left-4 sm:top-4 sm:px-4 sm:text-[11px] sm:tracking-[2px]">
//           {discount}% OFF
//         </span>

//         {/* Trending */}

//         <span className="absolute left-3 top-12 z-20 rounded-full bg-yellow-500 px-3 py-1 text-[9px] font-semibold uppercase tracking-[1.5px] text-white shadow-md sm:left-4 sm:top-16 sm:px-4 sm:text-[10px] sm:tracking-[2px]">
//           Trending
//         </span>

//         {/* Wishlist */}

//         <button
//           onClick={() => setLiked(!liked)}
//           className={`absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center rounded-full backdrop-blur-lg shadow-xl transition duration-300 sm:right-4 sm:top-4 sm:h-11 sm:w-11 ${liked
//             ? "bg-red-500 text-white"
//             : "bg-white/90 text-gray-700 hover:bg-red-500 hover:text-white"
//             }`}
//         >
//           <Heart
//             size={16}
//             className={liked ? "fill-current" : ""}
//           />
//         </button>

//         {/* Quick View */}

//         <button className="absolute right-3 top-12 z-20 hidden h-11 w-11 items-center justify-center rounded-full bg-white/90 text-gray-700 opacity-0 shadow-lg transition-all duration-500 hover:bg-yellow-500 hover:text-white group-hover:opacity-100 sm:right-4 sm:top-16 sm:flex">

//           <Eye size={18} />

//         </button>

//         {/* Product Image */}

//         <div className="h-[220px] w-full object-cover transition-all duration-700 group-hover:scale-110 sm:h-[300px]">

//           <img
//             src={product.img}
//             alt={product.name}
//             loading="lazy"
//             className="absolute inset-0 h-full w-full object-cover transition-all duration-700 group-hover:opacity-0 group-hover:scale-110"
//           />

//           <img
//             src={product.hoverImg || product.img}
//             alt={product.name}
//             loading="lazy"
//             className="absolute inset-0 h-full w-full object-cover opacity-0 transition-all duration-700 group-hover:opacity-100 group-hover:scale-110"
//           />

//         </div>
//         {/* Dark Gradient */}

//         <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/60 to-transparent"></div>

//         {/* Add to Cart (desktop hover reveal) */}

//         <button
//           onClick={handleAdd}
//           className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 translate-y-12 items-center gap-2 rounded-full bg-gradient-to-r from-yellow-500 to-yellow-600 px-6 py-3 text-sm font-semibold text-white opacity-0 shadow-xl transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 sm:flex"
//         >
//           <ShoppingBag size={17} />
//           {added ? "Added ✓" : "Add To Cart"}
//         </button>

//       </div>

//       {/* Content */}

//       <div className="flex flex-1 flex-col p-4 sm:p-5">

//         <p className="text-[10px] font-semibold uppercase tracking-[2px] text-yellow-600 sm:text-[11px] sm:tracking-[3px]">
//           Premium Collection
//         </p>

//         <Link to={`/product/${product.slug}`}>

//           <h3 className="mt-2 line-clamp-2 font-serif text-lg font-semibold text-gray-900 transition duration-300 group-hover:text-yellow-600 sm:mt-3 sm:text-xl">
//             {product.name}
//           </h3>

//         </Link>
//         {/* Rating */}

//         <div className="mt-3 flex flex-wrap items-center justify-between gap-2 sm:mt-4">

//           <div className="flex items-center gap-1">

//             {[1, 2, 3, 4, 5].map((star) => (
//               <Star
//                 key={star}
//                 size={14}
//                 className="fill-yellow-400 text-yellow-400 transition-transform duration-300 group-hover:scale-110"
//               />
//             ))}

//             <span className="ml-1.5 text-xs text-gray-500 sm:ml-2 sm:text-sm">
//               (128)
//             </span>

//           </div>

//           <span className="rounded-full bg-green-100 px-2.5 py-1 text-[10px] font-semibold text-green-700 sm:px-3 sm:text-[11px]">
//             In Stock
//           </span>

//         </div>

//         {/* Price */}

//         <div className="mt-4 flex items-end justify-between sm:mt-5">

//           <div>

//             <p className="text-xs text-gray-400 line-through sm:text-sm">
//               ₹{product.oldPrice.toLocaleString()}
//             </p>

//             <div className="mt-1 flex flex-wrap items-center gap-2 sm:gap-3">

//               <h4 className="text-xl font-bold text-gray-900 sm:text-2xl">
//                 ₹{product.price.toLocaleString()}
//               </h4>

//               <span className="rounded-full bg-red-100 px-2.5 py-1 text-[11px] font-semibold text-red-600 sm:px-3 sm:text-xs">
//                 Save {discount}%
//               </span>

//             </div>

//           </div>

//         </div>

//         {/* Features */}

//         <div className="mt-5 space-y-2.5 border-t border-gray-100 pt-4 sm:mt-6 sm:space-y-3 sm:pt-5">

//           <div className="flex items-center gap-2 text-xs text-gray-600 sm:text-sm">

//             <ShieldCheck
//               size={16}
//               className="shrink-0 text-yellow-500"
//             />

//             Premium Quality

//           </div>

//           <div className="flex items-center gap-2 text-xs text-gray-600 sm:text-sm">

//             <Truck
//               size={16}
//               className="shrink-0 text-yellow-500"
//             />

//             Free Shipping

//           </div>

//         </div>

//         {/* Buttons */}

//         <div className="mt-6 flex gap-2.5 sm:mt-8 sm:gap-3">

//          <Link
//   to={`/product/${product.slug}`}
//   className="flex flex-1 items-center justify-center h-11 rounded-full border border-transparent bg-[#123524] text-center text-[10.5px] font-semibold tracking-wide text-white transition-all duration-300 hover:scale-105 hover:border-[#123524] hover:shadow-[0_8px_20px_rgba(18,53,36,0.35)] sm:h-12 sm:text-sm"
// >
//   View Details
// </Link>

//           <button
//             onClick={handleAdd}
//             aria-label="Add to cart"
//             className="flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-full border border-yellow-500 text-yellow-600 transition-all duration-300 hover:bg-[#123524] hover:text-white hover:shadow-lg sm:h-[54px] sm:w-[54px]"
//           >
//             <ShoppingBag size={18} />
//           </button>

//         </div>

//       </div>

//     </div>

//   );
// }

// export default memo(ProductCard);
import { Link } from "react-router-dom";
import {
  Heart,
  Eye,
  ShoppingBag,
  Star,
  Truck,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";
import { useState, memo } from "react";
import { createPortal } from "react-dom";
import { useCart } from "../../context/CartContext";

function ProductCard({ product }) {
  const [liked, setLiked] = useState(false);
  const [added, setAdded] = useState(false);
  const { addToCart } = useCart();

  const discount = Math.round(
    ((product.oldPrice - product.price) / product.oldPrice) * 100
  );

  const handleAdd = (e) => {
    e.preventDefault();
    addToCart({
      id: product.id,
      slug: product.slug,
      name: product.name,
      price: product.price,
      oldPrice: product.oldPrice,
      img: product.img,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <div className="group relative flex h-full w-full max-w-[400px] flex-col overflow-hidden rounded-[22px] sm:rounded-[30px] bg-white shadow-lg transition-all duration-500 hover:-translate-y-1 ">

      {/* Border */}

      <div className="pointer-events-none absolute inset-0 rounded-[22px] sm:rounded-[30px] border border-yellow-100"></div>

      {/* Gold Shine */}

      <div className="absolute -left-40 top-0 z-30 h-full w-24 -skew-x-12 bg-gradient-to-r from-transparent via-white/70 to-transparent opacity-0 transition-all duration-1000 group-hover:left-[130%] group-hover:opacity-100"></div>

      {/* IMAGE */}

      <div className="relative overflow-hidden">

        {/* Sale Badge */}

        <span className="absolute left-3 top-3 z-20 rounded-full bg-gradient-to-r from-red-500 to-pink-500 px-3 py-1 text-[10px] font-bold uppercase tracking-[1.5px] text-white shadow-lg sm:left-4 sm:top-4 sm:px-4 sm:text-[11px] sm:tracking-[2px]">
          {discount}% OFF
        </span>

        {/* Trending */}

        <span className="absolute left-3 top-12 z-20 rounded-full bg-yellow-500 px-3 py-1 text-[9px] font-semibold uppercase tracking-[1.5px] text-white shadow-md sm:left-4 sm:top-16 sm:px-4 sm:text-[10px] sm:tracking-[2px]">
          Trending
        </span>

        {/* Wishlist */}

        <button
          onClick={() => setLiked(!liked)}
          className={`absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center rounded-full backdrop-blur-lg shadow-xl transition duration-300 sm:right-4 sm:top-4 sm:h-11 sm:w-11 ${liked
            ? "bg-red-500 text-white"
            : "bg-white/90 text-gray-700 hover:bg-red-500 hover:text-white"
            }`}
        >
          <Heart
            size={16}
            className={liked ? "fill-current" : ""}
          />
        </button>

        {/* Quick View */}

        <button className="absolute right-3 top-12 z-20 hidden h-11 w-11 items-center justify-center rounded-full bg-white/90 text-gray-700 opacity-0 shadow-lg transition-all duration-500 hover:bg-yellow-500 hover:text-white group-hover:opacity-100 sm:right-4 sm:top-16 sm:flex">

          <Eye size={18} />

        </button>

        {/* Product Image */}

        <div className="h-[220px] w-full object-cover transition-all duration-700 group-hover:scale-110 sm:h-[300px]">

          <img
            src={product.img}
            alt={product.name}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover transition-all duration-700 group-hover:opacity-0 group-hover:scale-110"
          />

          <img
            src={product.hoverImg || product.img}
            alt={product.name}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover opacity-0 transition-all duration-700 group-hover:opacity-100 group-hover:scale-110"
          />

        </div>
        {/* Dark Gradient */}

        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/60 to-transparent"></div>

        {/* Add to Cart (desktop hover reveal) */}

        <button
          onClick={handleAdd}
          className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 translate-y-12 items-center gap-2 rounded-full bg-gradient-to-r from-yellow-500 to-yellow-600 px-6 py-3 text-sm font-semibold text-white opacity-0 shadow-xl transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 sm:flex"
        >
          <ShoppingBag size={17} />
          {added ? "Added ✓" : "Add To Cart"}
        </button>

      </div>

      {/* Content */}

      <div className="flex flex-1 flex-col p-4 sm:p-5">

        <p className="text-[10px] font-semibold uppercase tracking-[2px] text-yellow-600 sm:text-[11px] sm:tracking-[3px]">
          Premium Collection
        </p>

        <Link to={`/product/${product.slug}`}>

          <h3 className="mt-2 line-clamp-2 font-serif text-lg font-semibold text-gray-900 transition duration-300 group-hover:text-yellow-600 sm:mt-3 sm:text-xl">
            {product.name}
          </h3>

        </Link>
        {/* Rating */}

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 sm:mt-4">

          <div className="flex items-center gap-1">

            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                size={14}
                className="fill-yellow-400 text-yellow-400 transition-transform duration-300 group-hover:scale-110"
              />
            ))}

            <span className="ml-1.5 text-xs text-gray-500 sm:ml-2 sm:text-sm">
              (128)
            </span>

          </div>

          <span className="rounded-full bg-green-100 px-2.5 py-1 text-[10px] font-semibold text-green-700 sm:px-3 sm:text-[11px]">
            In Stock
          </span>

        </div>

        {/* Price */}

        <div className="mt-4 flex items-end justify-between sm:mt-5">

          <div>

            <p className="text-xs text-gray-400 line-through sm:text-sm">
              ₹{product.oldPrice.toLocaleString()}
            </p>

            <div className="mt-1 flex flex-wrap items-center gap-2 sm:gap-3">

              <h4 className="text-xl font-bold text-gray-900 sm:text-2xl">
                ₹{product.price.toLocaleString()}
              </h4>

              <span className="rounded-full bg-red-100 px-2.5 py-1 text-[11px] font-semibold text-red-600 sm:px-3 sm:text-xs">
                Save {discount}%
              </span>

            </div>

          </div>

        </div>

        {/* Features */}

        <div className="mt-5 space-y-2.5 border-t border-gray-100 pt-4 sm:mt-6 sm:space-y-3 sm:pt-5">

          <div className="flex items-center gap-2 text-xs text-gray-600 sm:text-sm">

            <ShieldCheck
              size={16}
              className="shrink-0 text-yellow-500"
            />

            Premium Quality

          </div>

          <div className="flex items-center gap-2 text-xs text-gray-600 sm:text-sm">

            <Truck
              size={16}
              className="shrink-0 text-yellow-500"
            />

            Free Shipping

          </div>

        </div>

        {/* Buttons */}

        <div className="mt-6 flex gap-2.5 sm:mt-8 sm:gap-3">

         <Link
  to={`/product/${product.slug}`}
  className="flex flex-1 items-center justify-center h-11 rounded-full border border-transparent bg-[#123524] text-center text-[10.5px] font-semibold tracking-wide text-white transition-all duration-300 hover:scale-105 hover:border-[#123524] hover:shadow-[0_8px_20px_rgba(18,53,36,0.35)] sm:h-12 sm:text-sm"
>
  View Details
</Link>

          <button
            onClick={handleAdd}
            aria-label="Add to cart"
            className="flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-full border border-yellow-500 text-yellow-600 transition-all duration-300 hover:bg-[#123524] hover:text-white hover:shadow-lg sm:h-[54px] sm:w-[54px]"
          >
            <ShoppingBag size={18} />
          </button>

        </div>

      </div>

      {/* ================= Added to Cart toast (portal to <body>, fixed to viewport) ================= */}

      {typeof document !== "undefined" &&
        createPortal(
          <div
            className={`pointer-events-none fixed left-1/2 top-6 z-[9999] w-[calc(100%-2.5rem)] max-w-[360px] -translate-x-1/2 transition-all duration-500 ease-out sm:top-8 ${added
              ? "translate-y-0 opacity-100"
              : "-translate-y-8 opacity-0"
              }`}
          >
            <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[#123524] px-4 py-3.5 text-white shadow-2xl sm:px-5">

              <div className="h-11 w-11 shrink-0 overflow-hidden rounded-full border border-yellow-500/40 bg-white/10">
                <img
                  src={product.img}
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
                  {product.name}
                </p>
              </div>

              <ShoppingBag size={18} className="shrink-0 text-yellow-500" />

            </div>
          </div>,
          document.body
        )}

    </div>

  );
}

export default memo(ProductCard);