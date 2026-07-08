import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

import ProductCard from "../ui/ProductCard";
import { useProducts } from "../../utils/apiHooks";

const fallbackFeatured = [
  {
    id: 1,
    slug: "aurelia-diamond-ring",
    name: "Luxury Diamond Ring",
    price: 48900,
    oldPrice: 55900,
    img: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=700&q=80",
  },
  {
    id: 2,
    slug: "noor-gold-necklace-set",
    name: "Royal Necklace Set",
    price: 124900,
    oldPrice: 139900,
    img: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=700&q=80",
  },
  {
    id: 3,
    slug: "ira-pearl-drop-earrings",
    name: "Pearl Earrings",
    price: 21900,
    oldPrice: 25900,
    img: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=700&q=80",
  },
  {
    id: 4,
    slug: "zoya-tennis-bracelet",
    name: "Gold Bracelet",
    price: 65900,
    oldPrice: 73900,
    img: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=700&q=80",
  },
  {
    id: 5,
    slug: "emerald-necklace",
    name: "Emerald Necklace",
    price: 79900,
    oldPrice: 89900,
    img: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=700&q=80",
  },
  {
    id: 6,
    slug: "bridal-set",
    name: "Bridal Jewellery Set",
    price: 189900,
    oldPrice: 209900,
    img: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=700&q=80",
  },
];

export default function BestSellers() {
  const { products: featured } = useProducts({ best_seller: true }, fallbackFeatured);

  if (!featured.length) return null;

  return (
    <section className="relative overflow-hidden bg-[#fcf9f4] py-10 sm:py-15">

      {/* Background Glow */}

      <div className="absolute -left-40 top-0 h-96 w-96 rounded-full bg-yellow-100 blur-[140px]" />

      <div className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-yellow-100 blur-[160px]" />

     <div className="mx-auto w-full max-w-[1700px] px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Badge */}

        <div className="flex justify-center">

          <span className="rounded-full border border-yellow-300 bg-yellow-50 px-5 py-2 text-xs font-semibold uppercase tracking-[4px] text-yellow-700">

            Premium Collection

          </span>

        </div>

        {/* Heading */}

        <h2 className="mt-6 text-center font-serif text-5xl text-[#123524] font-bold">

          Best

          <span className="text-yellow-600"> Sellers</span>

        </h2>

        <p className="mx-auto mt-5 max-w-2xl text-center text-gray-500">

          Handpicked jewellery loved by thousands of customers.

        </p>

        {/* Divider */}
<div className="relative mt-14 px-1 sm:px-14 lg:px-20">

  {/* Left Button */}

  <button
    className="best-prev absolute left-0 top-1/2 z-20 hidden h-11 w-11 sm:flex sm:h-14 sm:w-14 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-xl border border-yellow-200 text-yellow-600 transition-all duration-300 hover:bg-yellow-500 hover:text-white hover:scale-110"
  >
    <ArrowLeft size={22} />
  </button>

  {/* Right Button */}

  <button
    className="best-next absolute right-0 top-1/2 z-20 hidden h-11 w-11 sm:flex sm:h-14 sm:w-14 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-xl border border-yellow-200 text-yellow-600 transition-all duration-300 hover:bg-yellow-500 hover:text-white hover:scale-110"
  >
    <ArrowRight size={22} />
  </button>

<Swiper
  modules={[Navigation, Autoplay]}
  navigation={{
    prevEl: ".best-prev",
    nextEl: ".best-next",
  }}
  autoplay={{
    delay: 3000,
    disableOnInteraction: false,
  }}
  loop={true}
  centeredSlides={false}
  slidesPerGroup={1}
  spaceBetween={28}
  breakpoints={{
    0: {
      slidesPerView: 1,
    },
    640: {
      slidesPerView: 2,
    },
    1024: {
      slidesPerView: 3,
    },
    1440: {
      slidesPerView: 3,
    },
  }}

 className="!px-4 !py-8"
  >
    {featured.map((product) => (
    <SwiperSlide
  key={product.id}
  className="flex h-auto justify-center !overflow-visible py-2"
>
  <ProductCard product={product} />
</SwiperSlide>
    ))}
  </Swiper>

</div>
        {/* View All Button */}

        <div className="mt-16 flex justify-center">

          <Link
            to="/products"
            className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-yellow-500 to-yellow-600 px-8 py-4 text-sm font-semibold uppercase tracking-[2px] text-white shadow-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-yellow-300/50"
          >
            View All Jewellery

            <ArrowRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>

        </div>

      </div>
    </section>
  );
}