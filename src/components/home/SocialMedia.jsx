import { Instagram, Facebook, Youtube, ArrowUpRight } from "lucide-react";

const gallery = [
  "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=500&q=80",
  "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=500&q=80",
  "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=500&q=80",
  "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=500&q=80",
  "https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=500&q=80",
  "/images/kundan-choker.jpg",
];

const socials = [
  { icon: Instagram, label: "Instagram", handle: "@oriajewels", href: "https://instagram.com" },
  { icon: Facebook, label: "Facebook", handle: "ORIA Jewels", href: "https://facebook.com" },
  { icon: Youtube, label: "YouTube", handle: "ORIA Jewels", href: "https://youtube.com" },
];

export default function SocialMedia() {
  return (
    <section className="relative overflow-hidden bg-[#123524] py-20 text-white sm:py-24">

      <div className="pointer-events-none absolute -left-32 top-0 h-80 w-80 rounded-full bg-yellow-500/10 blur-[140px]" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-yellow-500/10 blur-[150px]" />

      <div className="container-oria relative z-10">

        {/* Heading */}
        <div className="mx-auto mb-12 max-w-xl text-center">
          <span className="inline-block rounded-full border border-yellow-500/30 bg-yellow-500/10 px-5 py-2 text-xs font-semibold uppercase tracking-[3px] text-yellow-400">
            Follow The Sparkle
          </span>
          <h2 className="mt-5 text-white font-serif text-3xl font-bold sm:text-4xl">
            Join Us On <span className="text-yellow-500">Social Media</span>
          </h2>
          <p className="mt-3 text-gray-400">
            Real customers, real styling ideas, and first looks at new drops — tag us to be featured.
          </p>
        </div>

        {/* Instagram-style gallery */}
        <div className="mx-auto grid max-w-4xl grid-cols-3 gap-2 sm:gap-3 md:grid-cols-6">
          {gallery.map((src, i) => (
            <a
              key={i}
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-square overflow-hidden rounded-xl sm:rounded-2xl"
            >
              <img
                src={src}
                alt="ORIA Jewels on social media"
                loading="lazy"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition duration-300 group-hover:bg-black/40 group-hover:opacity-100">
                <Instagram size={20} className="text-white" />
              </div>
            </a>
          ))}
        </div>

        {/* Follow buttons */}
        <div className="mx-auto mt-12 flex max-w-2xl flex-wrap items-center justify-center gap-4">
          {socials.map(({ icon: Icon, label, handle, href }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-6 py-3.5 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-yellow-500/50 hover:bg-white/10"
            >
              <Icon size={18} className="text-yellow-500" />
              <span className="text-sm text-gray-300">
                <span className="font-semibold text-white">{label}</span> · {handle}
              </span>
              <ArrowUpRight size={14} className="text-gray-500 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-yellow-500" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
