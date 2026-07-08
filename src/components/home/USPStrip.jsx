import {
  ShieldCheck,
  Gem,
  RefreshCcw,
  Truck,
} from "lucide-react";

const items = [
  {
    icon: ShieldCheck,
    t: "BIS Hallmarked",
    s: "Certified purity guaranteed",
  },
  {
    icon: Gem,
    t: "Premium Quality",
    s: "Elegant & skin-friendly jewellery",
  },
  {
    icon: RefreshCcw,
    t: "Easy Exchange",
    s: "Hassle-free lifetime exchange",
  },
  {
    icon: Truck,
    t: "Free Shipping",
    s: "Fast & insured delivery across India",
  },
];

export default function USPStrip() {
  return (
    <section className="relative overflow-hidden bg-[#123524] py-16">

      {/* Gold Glow */}

      <div className="absolute -top-20 left-0 h-72 w-72 rounded-full bg-yellow-500/10 blur-[120px]" />

      <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-yellow-500/10 blur-[140px]" />

      <div className="container-oria relative z-10">

        {/* Heading */}

        <div className="mb-12 text-center">

          <span className="inline-block rounded-full border border-yellow-500/30 bg-yellow-500/10 px-5 py-2 text-xs font-semibold uppercase tracking-[4px] text-yellow-400">
            Why Choose Us
          </span>

          <h2 className="mt-5 font-serif text-4xl font-bold text-white">
            Luxury You Can
            <span className="text-yellow-500"> Trust</span>
          </h2>

          <p className="mt-3 text-gray-400">
            Crafted with elegance, delivered with confidence.
          </p>

        </div>

        {/* Cards */}

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

          {items.map(({ icon: Icon, t, s }) => (

            <div
              key={t}
              className="group rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:border-yellow-500/50 hover:bg-white/10"
            >

              {/* Icon */}

              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-yellow-500/10 transition-all duration-500 group-hover:scale-110 group-hover:bg-yellow-500">

                <Icon
                  size={30}
                  className="text-yellow-500 transition-all duration-500 group-hover:text-black"
                />

              </div>

              {/* Title */}

              <h3 className="mb-2 text-xl font-semibold text-white">
                {t}
              </h3>

              {/* Description */}

              <p className="text-sm leading-7 text-gray-400">
                {s}
              </p>

              {/* Bottom Line */}

              <div className="mt-6 h-[2px] w-12 bg-yellow-500 transition-all duration-500 group-hover:w-full" />

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}