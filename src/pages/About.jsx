import { Gem, ShieldCheck, Heart, Sparkles } from 'lucide-react'

const values = [
  { icon: Gem, title: 'Handcrafted Quality', text: 'Every piece is finished by skilled artisans and quality-checked before it reaches you.' },
  { icon: ShieldCheck, title: 'BIS Hallmarked', text: 'Certified purity on every gold piece, and certified stones on every diamond design.' },
  { icon: Heart, title: 'Made to be Loved', text: 'Designed for weddings, festivals and everyday moments — heirlooms in the making.' },
  { icon: Sparkles, title: 'Fair Pricing', text: 'Direct-to-you pricing without the markup of a traditional showroom.' },
]

export default function About() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#0B0B0B] py-24 text-white">
        <div className="pointer-events-none absolute -top-40 right-0 h-96 w-96 rounded-full bg-yellow-500/15 blur-[150px]" />
        <div className="container-oria relative z-10 max-w-2xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[3px] text-yellow-500">Our Story</p>
          <h1 className="font-serif text-4xl font-bold leading-tight sm:text-5xl text-white">
            Crafting jewellery worth <span className="text-yellow-500">passing down</span>
          </h1>
          <p className="mt-5 max-w-xl leading-7 text-gray-300">
            ORIA JEWELS crafts luxury, BIS-hallmarked gold and certified diamond jewellery in India.
            Inspired by heirloom craftsmanship standards, we bring direct-to-you pricing without
            compromising on quality — so every piece feels like it belongs in your family for generations.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="container-oria grid gap-12 py-16 lg:grid-cols-2 lg:items-center lg:py-24">
        <div className="overflow-hidden rounded-lux border border-[#e7e2d8]">
          <img src="/images/hero-jewellery-web.jpg" alt="ORIA Jewels craftsmanship" loading="lazy" className="h-[360px] w-full object-cover sm:h-[440px]" />
        </div>
        <div>
          <p className="eyebrow mb-3">Since 2024</p>
          <h2 className="mb-5 text-3xl font-display sm:text-4xl">Founded on craftsmanship, built on trust</h2>
          <p className="mb-4 leading-7 text-neutral-600">
            What began as a small atelier is today a growing collective of designers and karigars who
            share one belief: fine jewellery should feel personal. Every ORIA collection starts as a
            hand sketch before it becomes a finished piece.
          </p>
          <p className="leading-7 text-neutral-600">
            From bridal sets to everyday studs, we design for real Indian celebrations — weddings,
            festivals, first jobs, anniversaries — and back every piece with certified purity and an
            easy exchange promise.
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="border-t border-[#e7e2d8] bg-gold-soft/50 py-16 sm:py-20">
        <div className="container-oria">
          <h2 className="mb-12 text-center text-3xl font-display sm:text-4xl">What We Stand For</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(({ icon: Icon, title, text }) => (
              <div key={title} className="card-lux p-7 text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-gold-soft">
                  <Icon size={24} className="text-gold-dark" />
                </div>
                <h3 className="mb-2 font-display text-lg">{title}</h3>
                <p className="text-sm leading-6 text-neutral-500">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="container-oria py-16 sm:py-20">
        <div className="grid grid-cols-2 gap-8 text-center sm:grid-cols-4">
          {[
            ['12,000+', 'Happy Customers'],
            ['500+', 'Unique Designs'],
            ['28', 'States Delivered To'],
            ['4.8/5', 'Average Rating'],
          ].map(([num, label]) => (
            <div key={label}>
              <p className="font-display text-4xl text-gold-dark sm:text-5xl">{num}</p>
              <p className="mt-2 text-sm text-neutral-500">{label}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
