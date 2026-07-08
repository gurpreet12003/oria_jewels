import { useState } from 'react'
import { Mail, Phone, MapPin, Clock, Send } from 'lucide-react'

const info = [
  { icon: Mail, title: 'Email Us', text: 'support@oriajewels.com' },
  { icon: Phone, title: 'Call Us', text: '+91-99999-99999' },
  { icon: MapPin, title: 'Visit Us', text: 'Ghaziabad, Uttar Pradesh, India' },
  { icon: Clock, title: 'Hours', text: 'Mon–Sat, 10 AM – 7 PM IST' },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const submit = (e) => {
    e.preventDefault()
    setSent(true)
    setForm({ name: '', email: '', message: '' })
  }

  return (
    <div className="bg-white">
      <div className="border-b border-[#e7e2d8] bg-gold-soft/60">
        <div className="container-oria py-14 text-center sm:py-20">
          <p className="eyebrow mb-3">Get In Touch</p>
          <h1 className="text-4xl font-display sm:text-5xl">We'd Love to Hear From You</h1>
          <p className="mx-auto mt-4 max-w-xl text-neutral-500">
            Questions about an order, a custom piece, or just want to say hello? Reach out — our team
            typically responds within 24 hours.
          </p>
        </div>
      </div>

      <div className="container-oria grid gap-12 py-16 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
        {/* Info cards */}
        <div className="space-y-5">
          {info.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex items-start gap-4 rounded-lux border border-[#e7e2d8] p-5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold-soft">
                <Icon size={19} className="text-gold-dark" />
              </div>
              <div>
                <p className="font-medium text-ink">{title}</p>
                <p className="text-sm text-neutral-500">{text}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Form */}
        <div className="rounded-lux border border-[#e7e2d8] p-7 shadow-lux sm:p-9">
          {sent ? (
            <div className="py-10 text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-green-100 text-green-700">✓</div>
              <h3 className="mb-2 text-2xl font-display">Message Sent</h3>
              <p className="text-neutral-500">Thank you for reaching out — we'll get back to you shortly.</p>
              <button onClick={() => setSent(false)} className="btn btn-outline mt-6">Send Another Message</button>
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-4">
              <h3 className="mb-2 text-2xl font-display">Send a Message</h3>
              <input
                required placeholder="Your Name" value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
                className="w-full rounded-xl border border-[#e7e2d8] px-4 py-3 outline-none focus:border-gold"
              />
              <input
                required type="email" placeholder="Your Email" value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
                className="w-full rounded-xl border border-[#e7e2d8] px-4 py-3 outline-none focus:border-gold"
              />
              <textarea
                required rows={5} placeholder="How can we help?" value={form.message}
                onChange={e => setForm({ ...form, message: e.target.value })}
                className="w-full rounded-xl border border-[#e7e2d8] px-4 py-3 outline-none focus:border-gold"
              />
              <button className="btn btn-primary w-full justify-center sm:w-auto">
                <Send size={16} /> Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
