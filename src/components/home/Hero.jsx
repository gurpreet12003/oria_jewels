
import { useState, useEffect } from "react";
import {
  ArrowRight,
  Gem,
  ShieldCheck,
  Truck,
  RotateCcw,
} from "lucide-react";
import { useSiteContent } from "../../utils/apiHooks";

// Three images now — the admin panel can supply up to three via
// content.heroImages; anything missing falls back to these files.
// Drop your second and third hero shots in /public/images with these
// names, or update the admin panel's hero images field.
const FALLBACK = {
  heroImages: [
    "/images/hero-jewellery.png",
    "/images/gold-bangles.jpg",
    "/images/kundan-choker.jpg",
  ],
  heroTitleLine1: "Elegance",
  heroTitleLine2: "That Defines You",
  heroSubtitle:
    "Exquisite craftsmanship, timeless beauty, and unmatched quality — crafted to make every moment unforgettable.",
};

const SLIDE_INTERVAL = 5000;

// Marquee strip items — shown in an endless scrolling ticker right below
// the hero, same idea as the reference site's scrolling strip.
const MARQUEE_ITEMS = [
  "FREE INSURED SHIPPING",
  "BIS HALLMARKED",
  "LIFETIME EXCHANGE",
  "HANDCRAFTED WITH LOVE",
  "COD AVAILABLE",
  "PREMIUM ARTIFICIAL JEWELLERY",
];

function MarqueeStrip() {
  // Render the list twice back-to-back so the CSS animation can loop
  // seamlessly from -50% back to 0 without a visible jump/reset.
  const items = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div className="relative overflow-hidden border-y border-yellow-500/20 bg-[#fdf9f0] py-3 sm:py-4">
      <style>{`
        @keyframes oria-marquee-scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .oria-marquee-track {
          animation: oria-marquee-scroll 26s linear infinite;
        }
      `}</style>

      <div className="flex w-max whitespace-nowrap oria-marquee-track">
        {items.map((item, i) => (
          <span
            key={i}
            className="mx-4 flex items-center gap-4 text-[11px] font-semibold uppercase tracking-[2.5px] text-[#123524] sm:mx-6 sm:gap-6 sm:text-[13px] sm:tracking-[3.5px]"
          >
            {item}
            <span className="h-1.5 w-1.5 rotate-45 bg-yellow-500" />
          </span>
        ))}
      </div>
    </div>
  );
}

export default function HeroSection() {
  const { content } = useSiteContent();

  const heroImages =
    content.heroImages && content.heroImages.length > 0
      ? content.heroImages
      : FALLBACK.heroImages;

  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    if (heroImages.length <= 1) return;
    const timer = setInterval(() => {
      setActiveSlide((i) => (i + 1) % heroImages.length);
    }, SLIDE_INTERVAL);
    return () => clearInterval(timer);
  }, [heroImages.length]);

  // Keep the active slide in range if the image list shrinks (e.g. admin
  // removes an image while the page is open).
  useEffect(() => {
    if (activeSlide >= heroImages.length) setActiveSlide(0);
  }, [heroImages.length, activeSlide]);

  // hero_title from the admin panel is a single line (e.g. "Oira Jewels");
  // fall back to the two-line brand headline when it hasn't been customized.
  const heroTitle = content.heroTitle && content.heroTitle !== "Oira Jewels" ? content.heroTitle : null;
  const heroSubtitle = content.heroSubtitle || FALLBACK.heroSubtitle;

  return (
    <>
      {/* ================================================================ */}
      {/* DESKTOP / TABLET HERO (lg and up) — scaled ~20% tighter            */}
      {/* ================================================================ */}
      <section className="relative isolate hidden h-[100vh] p-4 overflow-hidden bg-[#123524] text-white lg:block lg:h-auto">

        {/* ================= Background Image Crossfade ================= */}

        <div className="absolute inset-0">

          {heroImages.map((src, i) => (
            <img
              key={src + i}
              src={src}
              alt="ORIA Jewels"
              className={`absolute inset-0 h-full w-full object-cover object-right transition-opacity duration-[1400ms] ease-in-out ${i === activeSlide ? "opacity-100" : "opacity-0"
                }`}
            />
          ))}

          {/* Left-to-right fade so text stays legible over the image */}

          <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-[#050505]/88 to-[#050505]/10" />

          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/30" />

          <div className="absolute inset-0 bg-[radial-gradient(circle_at_left,rgba(255,190,40,0.10),transparent_55%)]" />

        </div>

        <div className="relative z-20 mx-auto flex min-h-[64vh] max-w-[1450px] items-start pt-9 lg:pt-8">

          {/* ================= Content ================= */}
          <div className="w-full px-6 sm:px-10 lg:max-w-[520px] lg:px-12">

            {/* Eyebrow */}

            <div className="mb-6 flex items-center gap-2 text-yellow-500">

              <span className="h-px w-12 bg-yellow-500/40" />

              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 2c1.5 3 1.5 6 0 9-1.5-3-1.5-6 0-9ZM4 9c3 .5 5.5 2 7 5-3-.5-5.5-2-7-5ZM20 9c-3 .5-5.5 2-7 5 3-.5 5.5-2 7-5Z"
                  fill="currentColor"
                />
              </svg>

              <span className="text-[10px] uppercase tracking-[3.5px] text-yellow-400">
                Premium Artificial Jewellery
              </span>

              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 2c1.5 3 1.5 6 0 9-1.5-3-1.5-6 0-9ZM4 9c3 .5 5.5 2 7 5-3-.5-5.5-2-7-5ZM20 9c-3 .5-5.5 2-7 5 3-.5 5.5-2 7-5Z"
                  fill="currentColor"
                />
              </svg>
              <span className="h-px w-12 bg-yellow-500/40" />

            </div>

            {/* Heading */}

            <h1 className="font-serif text-[60px] font-bold leading-[1.08] sm:text-[]">
              {heroTitle ? (
                <span className="text-white">{heroTitle}</span>
              ) : (
                <>
                  <span className="text-white">Elegance</span>
                  <br />
                  <span className="text-yellow-500">That Defines You</span>
                </>
              )}
            </h1>

            {/* Divider */}

            <div className="my-6 flex items-center gap-3 text-yellow-500">

              <span className="h-px w-12 bg-yellow-500/40" />

              <span className="h-1.5 w-1.5 rotate-45 bg-yellow-500" />

              <span className="h-px w-12 bg-yellow-500/40" />

            </div>

            {/* Description */}

            <p className="max-w-md text-[13px] leading-7 text-gray-300">
              {heroSubtitle}
            </p>

            {/* Buttons */}

            <div className="mt-8 flex flex-wrap gap-4">

              <button className="group flex items-center gap-3 rounded-full bg-gradient-to-r from-yellow-500 to-yellow-600 px-4 py-3.5 text-[13px] font-semibold uppercase tracking-[2px] text-black transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(234,179,8,.35)]">

                Shop Collection

                <ArrowRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />

              </button>

              <button className="rounded-full border border-yellow-500 px-6 py-3.5 text-[13px] font-semibold uppercase tracking-[2px] text-yellow-500 transition-all duration-300 hover:bg-yellow-500 hover:text-black">
                Explore More
              </button>

            </div>

            {/* Slide indicators — click to jump between the three hero shots */}

            {heroImages.length > 1 && (
              <div className="mt-6 flex items-center gap-2">
                {heroImages.map((_, i) => (
                  <button
                    key={i}
                    aria-label={`Show hero image ${i + 1}`}
                    onClick={() => setActiveSlide(i)}
                    className={`h-[3px] rounded-full transition-all duration-300 ${i === activeSlide ? "w-7 bg-yellow-500" : "w-3 bg-white/25 hover:bg-white/40"
                      }`}
                  />
                ))}
              </div>
            )}

            {/* Trust Features Bar */}

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4 rounded-2xl border border-white/10 bg-white/[0.04] px-6 py-5 backdrop-blur-xl">

              {[
                { icon: Gem, title: "Premium Quality", subtitle: "Finest craftsmanship" },
                { icon: ShieldCheck, title: "Skin Friendly", subtitle: "Hypoallergenic" },
                { icon: Truck, title: "Free Shipping", subtitle: "Pan India" },
                { icon: RotateCcw, title: "Easy Returns", subtitle: "Hassle free" },
              ].map(({ icon: Icon, title, subtitle }, i) => (

                <div key={title} className="flex items-center gap-2.5">

                  {i !== 0 && (
                    <span className="hidden h-7 w-px bg-white/10 sm:block -ml-3 mr-1" />
                  )}

                  <Icon size={18} className="shrink-0 text-yellow-500" />

                  <div>
                    <p className="text-[13px] font-semibold text-white">{title}</p>
                    <p className="text-[11px] text-gray-400">{subtitle}</p>
                  </div>

                </div>

              ))}

            </div>

          </div>

        </div>

      </section>

      {/* Marquee strip — desktop/tablet, right after the hero */}
      <div className="hidden lg:block">
        <MarqueeStrip />
      </div>

      {/* ================================================================ */}
      {/* MOBILE HERO (below lg) — unchanged (20% reduction is desktop-only) */}
      {/* ================================================================ */}
      <section className="relative isolate overflow-visible bg-[#050505] text-white lg:hidden">

        <div className="relative h-[56vh] max-h-[680px] overflow-hidden">

          <div className="absolute inset-0">
            {heroImages.map((src, i) => (
              <img
                key={src + i}
                src={src}
                alt="ORIA Jewels"
                className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-[1400ms] ease-in-out ${i === activeSlide ? "opacity-100" : "opacity-0"
                  }`}
              />
            ))}

            <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-black/45 to-black/75" />

            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,190,40,0.12),transparent_55%)]" />
          </div>

          <div className="relative z-10 flex h-full flex-col items-center px-6 pt-20 text-center">

            {/* Eyebrow */}

            <div className="mb-4 flex items-center gap-3 text-yellow-500">

              <span className="h-px w-9 bg-yellow-500/40" />

              <span className="text-[10px] uppercase tracking-[3px] text-yellow-400">
                Premium Artificial Jewellery
              </span>

              <span className="h-px w-9 bg-yellow-500/40" />

            </div>

            {/* Heading */}

            <h1 className="font-serif text-[2.5rem] font-bold leading-[1.1]">
              {heroTitle ? (
                <span className="text-white">{heroTitle}</span>
              ) : (
                <>
                  <span className="text-white">Elegance</span>
                  <br />
                  <span className="text-yellow-500">That Defines You</span>
                </>
              )}
            </h1>

            {/* Divider */}

            <div className="my-4 flex items-center gap-3 text-yellow-500">

              <span className="h-px w-9 bg-yellow-500/40" />

              <span className="h-1.5 w-1.5 rotate-45 bg-yellow-500" />

              <span className="h-px w-9 bg-yellow-500/40" />

            </div>

            {/* Description */}

            <p className="max-w-[300px] text-[13.5px] leading-6 text-gray-300">
              {heroSubtitle}
            </p>

            {/* Button */}

            <button className="mt-7 flex items-center gap-2 rounded-full bg-gradient-to-r from-yellow-500 to-yellow-600 px-8 py-3.5 text-[12.5px] font-semibold uppercase tracking-[2px] text-black">
              Shop Collection
            </button>

            {/* Slide indicators */}

            {heroImages.length > 1 && (
              <div className="mt-5 flex items-center gap-2">
                {heroImages.map((_, i) => (
                  <button
                    key={i}
                    aria-label={`Show hero image ${i + 1}`}
                    onClick={() => setActiveSlide(i)}
                    className={`h-[3px] rounded-full transition-all duration-300 ${i === activeSlide ? "w-6 bg-yellow-500" : "w-2.5 bg-white/25"
                      }`}
                  />
                ))}
              </div>
            )}

          </div>

        </div>

        {/* Trust card — pulled up so it sits half on the image, half below it */}

        <div className="relative z-20 -mt-16 px-5">

          <div className="grid grid-cols-3 gap-2 rounded-[28px] border border-white/10 bg-[#161311] px-3 py-6 shadow-[0_20px_50px_rgba(0,0,0,0.45)]">

            {[
              { icon: ShieldCheck, label: "BIS\nHallmarked" },
              { icon: RotateCcw, label: "Lifetime\nExchange" },
              { icon: Truck, label: "Free Insured\nShipping" },
            ].map(({ icon: Icon, label }) => (

              <div key={label} className="flex flex-col items-center gap-2 text-center">

                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-yellow-500/40 text-yellow-500">
                  <Icon size={19} />
                </span>

                <p className="whitespace-pre-line text-[10.5px] font-medium leading-tight text-white">
                  {label}
                </p>

              </div>

            ))}

          </div>

        </div>

        <div className="h-6" />

        {/* Marquee strip — mobile, right after the trust card */}
        <MarqueeStrip />

      </section>
    </>
  );
}