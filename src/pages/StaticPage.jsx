import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

const FAQS = [
  { q: 'Is your jewellery BIS Hallmarked?', a: 'Yes. All our gold jewellery is BIS Hallmarked and every diamond piece ships with a certificate of authenticity.' },
  { q: 'Do you offer free shipping?', a: 'Yes, we offer free, fully insured shipping across India on every order, with dispatch within 24–48 hours.' },
  { q: 'What is your exchange policy?', a: 'We offer a lifetime exchange on manufacturing defects, and a 7-day return window on unused items in original packaging.' },
  { q: 'How do I know my ring size?', a: 'Each product page includes a size guide. If you\'re unsure, our support team can help you pick the right size before you order.' },
  { q: 'Can I customize a piece?', a: 'Select designs support customization. Reach out via our Contact page with the product name and your requirements.' },
]

const CONTENT = {
  FAQ: null, // rendered specially below
  'Privacy Policy': {
    intro: 'This Privacy Policy explains how ORIA JEWELS collects, uses, and protects your personal information when you use our website.',
    sections: [
      { h: 'Information We Collect', p: 'We collect information you provide directly — such as your name, email, shipping address, and order details — along with basic usage data to help us improve the site.' },
      { h: 'How We Use Your Information', p: 'Your information is used to process orders, provide customer support, send order updates, and — with your consent — share offers and new collection updates.' },
      { h: 'Data Security', p: 'We use industry-standard measures to protect your data. Payment details are processed securely and are never stored on our servers.' },
      { h: 'Your Rights', p: 'You may request access to, correction of, or deletion of your personal data at any time by contacting support@oriajewels.com.' },
    ],
  },
  'Refund Policy': {
    intro: 'We want you to love your ORIA piece. If something isn\'t right, here\'s how our refunds and returns work.',
    sections: [
      { h: 'Eligibility', p: 'Items can be returned within 7 days of delivery if unused, unworn, and in their original packaging with all tags intact.' },
      { h: 'Refund Timeline', p: 'Once we receive and inspect the returned item, refunds are processed to your original payment method within 5–7 business days.' },
      { h: 'Non-Returnable Items', p: 'Customized or made-to-order pieces cannot be returned unless there is a manufacturing defect.' },
      { h: 'Exchanges', p: 'We offer a lifetime exchange on manufacturing defects — reach out with your order number and photos of the issue.' },
    ],
  },
  'Terms & Conditions': {
    intro: 'By using the ORIA JEWELS website and placing an order, you agree to the following terms.',
    sections: [
      { h: 'Orders & Pricing', p: 'All prices are listed in INR and are inclusive of applicable taxes. We reserve the right to correct pricing errors before an order is confirmed.' },
      { h: 'Product Accuracy', p: 'We strive to display accurate colors and details for every piece; slight variations may occur due to screen settings and handcrafted finishing.' },
      { h: 'Intellectual Property', p: 'All designs, images, and content on this site are the property of ORIA JEWELS and may not be reproduced without permission.' },
      { h: 'Limitation of Liability', p: 'ORIA JEWELS is not liable for indirect damages arising from the use of our products beyond the value of the order placed.' },
    ],
  },
  'Shipping Policy': {
    intro: 'Here\'s everything you need to know about how we get your order to your doorstep.',
    sections: [
      { h: 'Dispatch Time', p: 'Orders are dispatched within 24–48 hours of confirmation, Monday through Saturday.' },
      { h: 'Delivery Time', p: 'Most orders arrive within 3–7 business days depending on your location. Remote areas may take slightly longer.' },
      { h: 'Shipping Charges', p: 'We offer free, fully insured shipping on all orders across India — no minimum order value required.' },
      { h: 'Order Tracking', p: 'You\'ll receive a tracking link by email and SMS as soon as your order ships.' },
    ],
  },
}

export default function StaticPage({ title }) {
  const [openIdx, setOpenIdx] = useState(0)
  const data = CONTENT[title]

  return (
    <div className="bg-white">
      <div className="border-b border-[#e7e2d8] bg-gold-soft/60">
        <div className="container-oria py-14 text-center sm:py-16">
          <p className="eyebrow mb-3">ORIA JEWELS</p>
          <h1 className="text-4xl font-display sm:text-5xl">{title}</h1>
        </div>
      </div>

      <div className="container-oria max-w-3xl py-14 sm:py-16">
        {title === 'FAQ' ? (
          <div className="space-y-3">
            {FAQS.map((f, i) => (
              <div key={f.q} className="overflow-hidden rounded-lux border border-[#e7e2d8]">
                <button
                  onClick={() => setOpenIdx(openIdx === i ? -1 : i)}
                  className="flex w-full items-center justify-between px-5 py-4 text-left font-medium text-ink sm:px-6"
                >
                  {f.q}
                  <ChevronDown size={18} className={`shrink-0 text-neutral-400 transition-transform ${openIdx === i ? 'rotate-180' : ''}`} />
                </button>
                {openIdx === i && (
                  <p className="border-t border-[#e7e2d8] px-5 pb-5 pt-4 leading-7 text-neutral-600 sm:px-6">{f.a}</p>
                )}
              </div>
            ))}
          </div>
        ) : data ? (
          <>
            <p className="mb-8 text-lg leading-7 text-neutral-600">{data.intro}</p>
            <div className="space-y-8">
              {data.sections.map(s => (
                <div key={s.h}>
                  <h2 className="mb-2 text-xl font-display">{s.h}</h2>
                  <p className="leading-7 text-neutral-600">{s.p}</p>
                </div>
              ))}
            </div>
            <p className="mt-10 text-sm text-neutral-400">Last updated: January 2026 · Questions? Contact support@oriajewels.com</p>
          </>
        ) : (
          <p className="text-neutral-500">Content for {title} coming soon.</p>
        )}
      </div>
    </div>
  )
}
