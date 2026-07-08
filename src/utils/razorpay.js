// Loads Razorpay's checkout.js on demand (no need to add a <script> tag to
// index.html up front — it's only fetched when someone actually checks out).
export function loadRazorpayScript() {
  return new Promise((resolve, reject) => {
    if (window.Razorpay) return resolve(true)
    const script = document.createElement('script')
    script.src = 'https://checkout.razorpay.com/v1/checkout.js'
    script.onload = () => resolve(true)
    script.onerror = () => reject(new Error('Failed to load Razorpay checkout script. Check your internet connection.'))
    document.body.appendChild(script)
  })
}

// Opens the Razorpay payment modal. Resolves with the raw Razorpay response
// on success, rejects on dismissal/failure.
export function openRazorpayCheckout({ keyId, amount, currency, razorpayOrderId, name, email, phone, orderNumber }) {
  return new Promise((resolve, reject) => {
    const options = {
      key: keyId,
      amount,
      currency,
      name: 'Oira Jewels',
      description: `Order ${orderNumber}`,
      order_id: razorpayOrderId,
      prefill: { name, email, contact: phone },
      theme: { color: '#CCA352' },
      handler: (response) => resolve(response),
      modal: {
        ondismiss: () => reject(new Error('Payment cancelled'))
      }
    }
    const rzp = new window.Razorpay(options)
    rzp.on('payment.failed', (response) => reject(new Error(response.error?.description || 'Payment failed')))
    rzp.open()
  })
}
