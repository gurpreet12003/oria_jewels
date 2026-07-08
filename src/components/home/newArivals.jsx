import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Sparkles } from "lucide-react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

import ProductCard from "../ui/ProductCard";
import { PRODUCTS } from "../../utils/constants";
import { useProducts } from "../../utils/apiHooks";

// Newest-looking picks from the catalog, tagged as arrivals for this section
const fallbackArrivals = [22, 19, 7, 11, 5, 24]
  .map((id) => PRODUCTS.find((p) => p.id === id))
  .filter(Boolean);

export default function NewArrivals() {
  const { products: arrivals } = useProducts({ new_arrival: true }, fallbackArrivals);

  if (!arrivals.length) return null;

  return (
    <section className="relative overflow-hidden bg-[#fcf9f4] py-20">

      {/* Background Glow */}

      <div className="absolute -left-40 top-0 h-96 w-96 rounded-full bg-yellow-100 blur-[140px]" />

      <div className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-yellow-100 blur-[160px]" />

      <div className="mx-auto w-full max-w-[1700px] px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Small Badge */}

        <div className="flex justify-center">

          <span className="flex items-center gap-2 rounded-full border border-yellow-300 bg-yellow-50 px-5 py-2 text-xs font-semibold uppercase tracking-[4px] text-yellow-700">

            <Sparkles size={14} />

            Just Arrived

          </span>

        </div>

        {/* Heading */}

        <h2 className="mt-6 text-center font-serif text-5xl font-bold text-gray-900">

          New

          <span className="text-yellow-600">
            {" "}Arrivals
          </span>

        </h2>

        <p className="mx-auto mt-5 max-w-2xl text-center text-gray-500">

          Discover the newest additions to our premium jewellery
          collection crafted for every occasion.

        </p>

        {/* Slider */}

        <div className="relative mt-14 px-1 sm:px-14 lg:px-20">

          {/* Left Button */}

          <button
            className="arrival-prev absolute left-0 top-1/2 z-20 hidden h-11 w-11 sm:flex sm:h-14 sm:w-14 -translate-y-1/2 items-center justify-center rounded-full bg-white text-yellow-600 shadow-xl border border-yellow-200 transition-all duration-300 hover:scale-110 hover:bg-yellow-500 hover:text-white"
          >
            <ArrowLeft size={22} />
          </button>

          {/* Right Button */}

          <button
            className="arrival-next absolute right-0 top-1/2 z-20 hidden h-11 w-11 sm:flex sm:h-14 sm:w-14 -translate-y-1/2 items-center justify-center rounded-full bg-white text-yellow-600 shadow-xl border border-yellow-200 transition-all duration-300 hover:scale-110 hover:bg-yellow-500 hover:text-white"
          >
            <ArrowRight size={22} />
          </button>

          <Swiper
            modules={[Navigation, Autoplay]}
            navigation={{
              prevEl: ".arrival-prev",
              nextEl: ".arrival-next",
            }}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
            }}
            loop={true}
            centeredSlides={false}
            slidesPerGroup={1}
            speed={900}
            spaceBetween={28}
            breakpoints={{
              0: { slidesPerView: 1 },
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
              1440: { slidesPerView: 3 },
            }}
            className="!px-4 !py-8"
          >
            {arrivals.map((product) => (
              <SwiperSlide
                key={product.id}
                className="flex h-auto justify-center !overflow-visible py-2"
              >
                <ProductCard product={product} />
              </SwiperSlide>
            ))}
          </Swiper>

        </div>

        {/* View All */}

        <div className="mt-16 flex justify-center">

          <Link
            to="/products"
            className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-yellow-500 to-yellow-600 px-8 py-4 text-sm font-semibold uppercase tracking-[2px] text-white shadow-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-yellow-300/50"
          >
            Explore New Collection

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