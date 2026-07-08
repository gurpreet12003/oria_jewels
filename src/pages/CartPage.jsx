import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Minus, Plus, Trash2, ShoppingBag, ShieldCheck, Truck, ChevronLeft } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { CheckoutAPI } from '../services/api'
import { loadRazorpayScript, openRazorpayCheckout } from '../utils/razorpay'

const EMPTY_FORM = { name: '', email: '', phone: '', address: '', city: '', state: '', pincode: '' }

export default function CartPage() {
  const { items, subtotal, totalMRP, savings, removeFromCart, updateQty, clearCart } = useCart()
  const [step, setStep] = useState('cart') // 'cart' | 'address' | 'success'
  const [form, setForm] = useState(EMPTY_FORM)
  const [processing, setProcessing] = useState(false)
  const [error, setError] = useState('')
  const [orderNumber, setOrderNumber] = useState('')
  const shipping = 0
  const total = subtotal + shipping

  async function handlePay(e) {
    e.preventDefault()
    setError('')

    if (!form.name || !form.phone || !form.address || !form.city || !form.pincode) {
      setError('Please fill in all required fields.')
      return
    }

    setProcessing(true)
    try {
      const { data: order } = await CheckoutAPI.createOrder({
        customer_name: form.name,
        customer_email: form.email,
        customer_phone: form.phone,
        shipping_address: form.address,
        city: form.city,
        state: form.state,
        pincode: form.pincode,
        items: items.map((i) => ({ product_id: i.id, quantity: i.qty }))
      })

      await loadRazorpayScript()

      const payment = await openRazorpayCheckout({
        keyId: order.key_id,
        amount: order.amount,
        currency: order.currency,
        razorpayOrderId: order.razorpay_order_id,
        name: form.name,
        email: form.email,
        phone: form.phone,
        orderNumber: order.order_number
      })

      await CheckoutAPI.verifyPayment({
        order_id: order.order_id,
        razorpay_order_id: payment.razorpay_order_id,
        razorpay_payment_id: payment.razorpay_payment_id,
        razorpay_signature: payment.razorpay_signature
      })

      setOrderNumber(order.order_number)
      clearCart()
      setStep('success')
    } catch (err) {
      setError(err.message || 'Something went wrong while processing your payment. Please try again.')
    } finally {
      setProcessing(false)
    }
  }

  if (step === 'success') {
    return (
      <div className="container-oria flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
        <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-green-700">✓</div>
        <h1 className="text-3xl font-display sm:text-4xl">Order placed!</h1>
        <p className="mt-3 max-w-md text-neutral-500">
          Thank you for shopping with ORIA JEWELS. Your order <strong>{orderNumber}</strong> has been confirmed and a receipt is on its way to your email.
        </p>
        <Link to="/products" className="btn btn-primary mt-8">Continue Shopping</Link>
      </div>
    )
  }

  if (items.length === 0) {
    return (
      <div className="container-oria flex min-h-[55vh] flex-col items-center justify-center py-20 text-center">
        <ShoppingBag size={48} className="mb-5 text-neutral-300" />
        <h1 className="text-3xl font-display">Your bag is empty</h1>
        <p className="mt-2 text-neutral-500">Looks like you haven't added anything yet.</p>
        <Link to="/products" className="btn btn-gold mt-7">Shop Now</Link>
      </div>
    )
  }

  return (
    <div className="container-oria py-10 sm:py-16">
      <h1 className="mb-8 text-3xl font-display sm:text-4xl">
        {step === 'address' ? 'Shipping Details' : `Your Bag (${items.length})`}
      </h1>

      <div className="grid gap-10 lg:grid-cols-[1fr_360px]">
        {step === 'cart' ? (
          <div className="space-y-4">
            {items.map(item => (
              <div key={item.id} className="flex gap-4 rounded-lux border border-[#e7e2d8] p-4 sm:gap-6 sm:p-5">
                <img src={item.img} alt={item.name} loading="lazy" className="h-24 w-24 shrink-0 rounded-xl object-cover sm:h-28 sm:w-28" />

                <div className="flex flex-1 flex-col justify-between">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <Link to={`/product/${item.slug}`} className="font-display text-lg hover:text-gold-dark sm:text-xl">
                        {item.name}
                      </Link>
                      <p className="mt-1 text-sm text-neutral-500">₹{item.price.toLocaleString('en-IN')} each</p>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      aria-label="Remove item"
                      className="shrink-0 text-neutral-400 hover:text-red-600"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center rounded-full border border-[#e7e2d8]">
                      <button
                        onClick={() => updateQty(item.id, item.qty - 1)}
                        className="flex h-9 w-9 items-center justify-center text-neutral-600 hover:text-gold-dark"
                        aria-label="Decrease quantity"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="w-8 text-center text-sm font-medium">{item.qty}</span>
                      <button
                        onClick={() => updateQty(item.id, item.qty + 1)}
                        className="flex h-9 w-9 items-center justify-center text-neutral-600 hover:text-gold-dark"
                        aria-label="Increase quantity"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                    <p className="font-semibold text-ink">₹{(item.price * item.qty).toLocaleString('en-IN')}</p>
                  </div>
                </div>
              </div>
            ))}

            <Link to="/products" className="inline-block pt-2 text-sm text-gold-dark hover:underline">
              ← Continue Shopping
            </Link>
          </div>
        ) : (
          <form onSubmit={handlePay} className="space-y-5 rounded-lux border border-[#e7e2d8] p-6 sm:p-7">
            <button type="button" onClick={() => setStep('cart')} className="flex items-center gap-1 text-sm text-neutral-500 hover:text-gold-dark">
              <ChevronLeft size={16} /> Back to bag
            </button>

            {error && <div className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}

            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Full name *" full>
                <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
              </Field>
              <Field label="Phone *">
                <input type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} required />
              </Field>
              <Field label="Email">
                <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
              </Field>
              <Field label="Address *" full>
                <textarea rows={2} value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} required />
              </Field>
              <Field label="City *">
                <input value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} required />
              </Field>
              <Field label="State">
                <input value={form.state} onChange={(e) => setForm({ ...form, state: e.target.value })} />
              </Field>
              <Field label="Pincode *">
                <input value={form.pincode} onChange={(e) => setForm({ ...form, pincode: e.target.value })} required />
              </Field>
            </div>

            <button type="submit" disabled={processing} className="btn btn-gold w-full justify-center">
              {processing ? 'Processing…' : `Pay ₹${total.toLocaleString('en-IN')}`}
            </button>
          </form>
        )}

        {/* Order summary */}
        <div className="h-fit rounded-lux border border-[#e7e2d8] bg-gold-soft/50 p-6 sm:p-7">
          <h3 className="mb-5 font-display text-xl">Order Summary</h3>

          <div className="space-y-3 text-[14.5px] text-neutral-600">
            <div className="flex justify-between">
              <span>MRP Total</span>
              <span>₹{totalMRP.toLocaleString('en-IN')}</span>
            </div>
            {savings > 0 && (
              <div className="flex justify-between text-green-700">
                <span>You Save</span>
                <span>− ₹{savings.toLocaleString('en-IN')}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span>Shipping</span>
              <span className="text-green-700">Free</span>
            </div>
          </div>

          <div className="my-5 border-t border-[#e7e2d8]" />

          <div className="flex justify-between text-lg font-semibold text-ink">
            <span>Total</span>
            <span>₹{total.toLocaleString('en-IN')}</span>
          </div>

          {step === 'cart' && (
            <button onClick={() => setStep('address')} className="btn btn-gold mt-7 w-full justify-center">
              Proceed to Checkout
            </button>
          )}

          <div className="mt-6 space-y-3 border-t border-[#e7e2d8] pt-5 text-sm text-neutral-600">
            <div className="flex items-center gap-2"><ShieldCheck size={16} className="text-gold-dark" /> BIS Hallmarked & Certified</div>
            <div className="flex items-center gap-2"><Truck size={16} className="text-gold-dark" /> Free Insured Shipping</div>
          </div>
        </div>
      </div>
    </div>
  )
}

function Field({ label, full, children }) {
  return (
    <label className={`block text-sm ${full ? 'sm:col-span-2' : ''}`}>
      <span className="mb-1.5 block font-medium text-neutral-700">{label}</span>
      <div className="[&>input]:w-full [&>input]:rounded-xl [&>input]:border [&>input]:border-[#e7e2d8] [&>input]:px-4 [&>input]:py-2.5 [&>input]:outline-none [&>input]:focus:border-gold [&>textarea]:w-full [&>textarea]:rounded-xl [&>textarea]:border [&>textarea]:border-[#e7e2d8] [&>textarea]:px-4 [&>textarea]:py-2.5 [&>textarea]:outline-none [&>textarea]:focus:border-gold">
        {children}
      </div>
    </label>
  )
}
