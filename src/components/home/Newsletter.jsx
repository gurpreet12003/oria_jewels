export default function Newsletter() {
  return (
    <section className="py-20 bg-gold-soft">
      <div className="container-oria text-center max-w-xl mx-auto">
        <h2 className="text-4xl font-display mb-2">Join the ORIA Circle</h2>
        <p className="text-neutral-500 mb-5">Get 10% off your first order + early access to new drops.</p>
        <form 
          onSubmit={e => { e.preventDefault(); alert('Subscribed! – connect to API in Module 6') }}
          className="flex gap-2.5 max-w-lg mx-auto"
        >
          <input 
            type="email" required 
            placeholder="Your email address"
            className="flex-1 px-5 py-3.5 rounded-full border border-[#e7e2d8] bg-white outline-none focus:border-gold"
          />
          <button className="btn btn-gold">Subscribe</button>
        </form>
      </div>
    </section>
  )
}
