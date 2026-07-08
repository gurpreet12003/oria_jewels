import { Link } from "react-router-dom";
import {
  Facebook,
  Instagram,
  Twitter,
  Youtube,
  Mail,
  Phone,
  MapPin,
  CreditCard,
  ShieldCheck,
  Truck,
  RotateCcw,
  Send,
} from "lucide-react";

export default function Footer() {
  const logo = "/images/mainLogo.png";

  return (
    <footer className="border-t border-yellow-500/20 bg-[#0e2a1d] text-white">

      {/* Top */}

      <div className="container-oria py-20">

        <div className="grid gap-14 lg:grid-cols-[2fr_1fr_1fr_1fr]">

          {/* ================= LEFT ================= */}

          <div>

            <Link to="/" className="inline-block">

              <img
                src={logo}
                alt="ORIA Jewels"
                className="h-28 w-auto object-contain"
              />

            </Link>

            <p className="mt-7 max-w-md text-[16px] leading-8 text-gray-400">

              Discover timeless elegance with ORIA Jewels.

              Premium artificial jewellery crafted for modern women
              with luxury, beauty and affordability.

            </p>

            {/* Contact */}

            <div className="mt-8 space-y-4">

              <div className="flex items-center gap-3 text-gray-300">

                <MapPin
                  size={18}
                  className="text-yellow-500"
                />

                Ghaziabad, Uttar Pradesh

              </div>

              <div className="flex items-center gap-3 text-gray-300">

                <Mail
                  size={18}
                  className="text-yellow-500"
                />

                support@oriajewels.com

              </div>

              <div className="flex items-center gap-3 text-gray-300">

                <Phone
                  size={18}
                  className="text-yellow-500"
                />

                +91 98765 43210

              </div>

            </div>

            {/* Social */}

            <div className="mt-8 flex gap-4">

              {[
                Facebook,
                Instagram,
                Twitter,
                Youtube,
              ].map((Icon, index) => (
                <button
                  key={index}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-yellow-500/30 bg-[#141414] text-yellow-500 transition hover:-translate-y-1 hover:border-yellow-500 hover:bg-yellow-500 hover:text-black"
                >
                  <Icon size={18} />
                </button>
              ))}

            </div>

          </div>

          {/* ================= SHOP ================= */}

          <div>

            <h4 className="mb-7 text-sm font-semibold uppercase tracking-[4px] text-yellow-500">

              Shop

            </h4>

            <div className="space-y-4 text-[15px]">

              {[
                "Rings",
                "Necklaces",
                "Earrings",
                "Bracelets",
                "Bangles",
              ].map((item) => (
                <Link
                  key={item}
                  to={`/products/${item.toLowerCase()}`}
                  className="block text-gray-400 transition hover:translate-x-1 hover:text-yellow-500"
                >
                  {item}
                </Link>
              ))}

            </div>

          </div>

          {/* ================= HELP ================= */}

          <div>

            <h4 className="mb-7 text-sm font-semibold uppercase tracking-[4px] text-yellow-500">

              Help

            </h4>

            <div className="space-y-4 text-[15px]">

              {[
                "FAQ",
                "Shipping Policy",
                "Refund Policy",
                "Contact Us",
              ].map((item) => (
                <Link
                  key={item}
                  to="/"
                  className="block text-gray-400 transition hover:translate-x-1 hover:text-yellow-500"
                >
                  {item}
                </Link>
              ))}

            </div>

          </div>

          {/* ================= NEWSLETTER ================= */}

          <div>

            <h4 className="mb-7 text-sm font-semibold uppercase tracking-[4px] text-yellow-500">

              Stay Connected

            </h4>

            <p className="mb-5 text-gray-400">

              Subscribe for exclusive offers &
              new arrivals.

            </p>

            <div className="relative">

              <input
                type="email"
                placeholder="Enter your email"
                className="w-full rounded-full border border-yellow-500/30 bg-[#141414] py-4 pl-5 pr-14 text-white outline-none placeholder:text-gray-500 focus:border-yellow-500"
              />

              <button className="absolute right-2 top-2 flex h-10 w-10 items-center justify-center rounded-full bg-yellow-500 text-black transition hover:scale-105">

                <Send size={18} />

              </button>

            </div>

            {/* Trust */}

            <div className="mt-8 space-y-4">

              <div className="flex items-center gap-3">

                <CreditCard className="text-yellow-500" size={18} />

                <span className="text-sm text-gray-400">
                  Secure Payments
                </span>

              </div>

              <div className="flex items-center gap-3">

                <Truck className="text-yellow-500" size={18} />

                <span className="text-sm text-gray-400">
                  Free Shipping
                </span>

              </div>

              <div className="flex items-center gap-3">

                <RotateCcw className="text-yellow-500" size={18} />

                <span className="text-sm text-gray-400">
                  Easy Returns
                </span>

              </div>

              <div className="flex items-center gap-3">

                <ShieldCheck className="text-yellow-500" size={18} />

                <span className="text-sm text-gray-400">
                  100% Secure Checkout
                </span>

              </div>

            </div>

          </div>

        </div>

      </div>

      {/* Bottom */}

      <div className="border-t border-yellow-500/20">

        <div className="container-oria flex flex-col items-center justify-between gap-5 py-6 text-sm md:flex-row">

          <p className="text-gray-400">

            © {new Date().getFullYear()}

            <span className="font-semibold text-yellow-500">
              {" "}ORIA JEWELS
            </span>

            {" "}All Rights Reserved.

          </p>

          <div className="flex gap-7">

            <Link
              to="/privacy-policy"
              className="text-gray-400 transition hover:text-yellow-500"
            >
              Privacy
            </Link>

            <Link
              to="/terms"
              className="text-gray-400 transition hover:text-yellow-500"
            >
              Terms
            </Link>

            <Link
              to="/contact"
              className="text-gray-400 transition hover:text-yellow-500"
            >
              Contact
            </Link>

          </div>

        </div>

      </div>

    </footer>
  );
}