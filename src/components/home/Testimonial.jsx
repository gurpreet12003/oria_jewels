import { Star, Quote } from "lucide-react";

const reviews = [
  {
    name: "Ananya S.",
    city: "Mumbai",
    rating: 5,
    text: "Absolutely stunning craftsmanship. Feels like premium showroom quality at a much better price. My bridal set from ORIA is an heirloom already.",
  },
  {
    name: "Rhea Kapoor",
    city: "Delhi",
    rating: 5,
    text: "Ordered the Noor necklace set for my sister's wedding — the finishing and packaging were beyond expectations. Delivery was quick too.",
  },
  {
    name: "Priya Menon",
    city: "Bengaluru",
    rating: 4,
    text: "Beautiful earrings, exactly like the pictures. Customer support helped me pick the right size for my mangalsutra chain.",
  },
  {
    name: "Sneha Iyer",
    city: "Chennai",
    rating: 5,
    text: "The gold bangles set is gorgeous and skin-friendly, no irritation even after wearing all day. Will definitely shop again.",
  },
  {
    name: "Kavya Reddy",
    city: "Hyderabad",
    rating: 5,
    text: "Loved the easy exchange policy — got my ring resized without any hassle. Great experience end to end.",
  },
  {
    name: "Ishita Verma",
    city: "Pune",
    rating: 4,
    text: "Elegant designs and the BIS hallmark gave me confidence in the purity. Shipping was well insured and secure.",
  },
];

export default function Testimonial() {
  return (
    <section className="relative overflow-hidden bg-white py-20 sm:py-24">
      <div className="container-oria">

        {/* Heading */}
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="eyebrow mb-3">Loved By 12,000+ Customers</p>
          <h2 className="font-display text-3xl sm:text-4xl">What Our <span className="text-yellow-500">Customers Say</span> </h2>
          <div className="mt-4 flex items-center justify-center gap-2 text-gold">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star key={s} size={18} className="fill-gold text-gold" />
            ))}
            <span className="ml-1 text-sm text-neutral-500">4.8 out of 5 · 2,400+ reviews</span>
          </div>
        </div>

        {/* Reviews grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {reviews.map((r) => (
            <div
              key={r.name}
              className="card-lux flex flex-col gap-4 p-7"
            >
              <Quote size={26} className="text-gold-light" />

              <div className="flex items-center gap-1 text-gold">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={14}
                    className={i < r.rating ? "fill-gold text-gold" : "fill-neutral-200 text-neutral-200"}
                  />
                ))}
              </div>

              <p className="flex-1 text-[15px] leading-7 text-neutral-600">"{r.text}"</p>

              <div className="flex items-center gap-3 border-t border-[#e7e2d8] pt-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold-soft font-display text-sm text-gold-dark">
                  {r.name.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-medium text-ink">{r.name}</p>
                  <p className="text-xs text-neutral-500">{r.city} · Verified Buyer</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
