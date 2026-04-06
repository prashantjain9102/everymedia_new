export default function ContactUsPage() {
  return (
    <main className="min-h-screen bg-stone-50 text-stone-900">
      <section className="relative overflow-hidden bg-stone-900 py-20 px-6 text-white">
        <div className="mx-auto max-w-5xl">
          <h1 className="text-5xl font-semibold md:text-6xl">Contact Us</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-stone-300">
            Need help shaping your brand story? Reach out to Everymedia and our team will help you build campaigns that connect, convert, and create real perception value.
          </p>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="mx-auto grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-start max-w-7xl">
          <div className="space-y-10 rounded-3xl border border-stone-200 bg-white p-10 shadow-[0_30px_120px_rgba(15,23,42,0.08)]">
            <div className="space-y-4">
              <p className="text-sm uppercase tracking-[0.32em] text-stone-500">Get in touch</p>
              <h2 className="text-3xl font-semibold">Start your next digital journey with us</h2>
              <p className="text-base leading-7 text-stone-600">
                Share your challenge and we’ll connect you with the right team member, whether you need strategy, creative production, or digital execution.
              </p>
            </div>

            <form className="grid gap-6">
              <div className="grid gap-6 sm:grid-cols-2">
                <label className="space-y-2 text-sm text-stone-700">
                  <span>Name</span>
                  <input
                    type="text"
                    placeholder="Your name"
                    className="w-full rounded-2xl border border-stone-200 bg-stone-50 px-4 py-3 text-sm outline-none transition focus:border-stone-900 focus:ring-2 focus:ring-stone-200"
                  />
                </label>
                <label className="space-y-2 text-sm text-stone-700">
                  <span>Email</span>
                  <input
                    type="email"
                    placeholder="you@example.com"
                    className="w-full rounded-2xl border border-stone-200 bg-stone-50 px-4 py-3 text-sm outline-none transition focus:border-stone-900 focus:ring-2 focus:ring-stone-200"
                  />
                </label>
              </div>

              <label className="space-y-2 text-sm text-stone-700">
                <span>Company</span>
                <input
                  type="text"
                  placeholder="Your company"
                  className="w-full rounded-2xl border border-stone-200 bg-stone-50 px-4 py-3 text-sm outline-none transition focus:border-stone-900 focus:ring-2 focus:ring-stone-200"
                />
              </label>

              <label className="space-y-2 text-sm text-stone-700">
                <span>Message</span>
                <textarea
                  rows="6"
                  placeholder="Tell us about your project"
                  className="w-full rounded-2xl border border-stone-200 bg-stone-50 px-4 py-3 text-sm outline-none transition focus:border-stone-900 focus:ring-2 focus:ring-stone-200"
                />
              </label>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center rounded-2xl bg-stone-900 px-6 py-4 text-sm font-semibold text-white transition hover:bg-stone-700"
              >
                Send Message
              </button>
            </form>
          </div>

          <aside className="space-y-10 rounded-3xl border border-stone-200 bg-white p-10 shadow-[0_30px_120px_rgba(15,23,42,0.08)]">
            <div className="space-y-3">
              <p className="text-sm uppercase tracking-[0.32em] text-stone-500">Office</p>
              <h3 className="text-2xl font-semibold">Mumbai, India</h3>
              <p className="text-sm leading-7 text-stone-600">
                12 Digital Studio Avenue<br />
                Bandra Kurla Complex<br />
                Mumbai, MH 400051
              </p>
            </div>

            <div className="space-y-3">
              <p className="text-sm uppercase tracking-[0.32em] text-stone-500">Reach us</p>
              <ul className="space-y-3 text-sm text-stone-700">
                <li>Email: <a href="mailto:hello@everymedia.in" className="font-semibold text-stone-900 hover:text-stone-700">hello@everymedia.in</a></li>
                <li>Phone: <a href="tel:+912222345678" className="font-semibold text-stone-900 hover:text-stone-700">+91 22 2234 5678</a></li>
                <li>Hours: Mon – Fri, 9am – 7pm IST</li>
              </ul>
            </div>

            <div className="space-y-3">
              <p className="text-sm uppercase tracking-[0.32em] text-stone-500">Follow</p>
              <div className="flex flex-wrap gap-3 text-sm">
                <a href="#" className="rounded-full border border-stone-200 px-4 py-2 text-stone-700 transition hover:bg-stone-900 hover:text-white">Instagram</a>
                <a href="#" className="rounded-full border border-stone-200 px-4 py-2 text-stone-700 transition hover:bg-stone-900 hover:text-white">LinkedIn</a>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
