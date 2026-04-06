export default function Footer() {
  return (
    <footer className="bg-[#090A0C] text-white">
      <div className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div className="space-y-6">
            <h3 className="text-3xl font-semibold">We Shape Perception.</h3>
            <a href="mailto:hello@everymedia.in" className="text-sm font-semibold uppercase tracking-[0.32em] text-stone-300">
              hello@everymedia.in
            </a>
          </div>
          <div className="grid gap-10 sm:grid-cols-2">
            <div>
              <p className="mb-4 text-sm uppercase tracking-[0.32em] text-stone-500">Company</p>
              <ul className="space-y-3 text-sm text-stone-300">
                <li><a href="#work" className="transition hover:text-white">Work</a></li>
                <li><a href="#about" className="transition hover:text-white">About</a></li>
                <li><a href="#services" className="transition hover:text-white">Services</a></li>
              </ul>
            </div>
            <div>
              <p className="mb-4 text-sm uppercase tracking-[0.32em] text-stone-500">Headquarters</p>
              <ul className="space-y-3 text-sm text-stone-300">
                <li><a href="#" className="transition hover:text-white">Mumbai, India</a></li>
                <li><a href="#" className="transition hover:text-white">Global Reach</a></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-16 flex flex-col items-start justify-between gap-6 border-t border-stone-800 pt-8 sm:flex-row sm:items-center">
          <div>
            <div className="text-lg font-semibold uppercase tracking-[0.32em]">everymedia</div>
            <p className="mt-2 text-sm text-stone-500">© 2025 Everymedia Tech.</p>
          </div>
          <div className="flex flex-wrap gap-4 text-sm text-stone-300">
            <a href="#" className="transition hover:text-white">Instagram</a>
            <a href="#" className="transition hover:text-white">LinkedIn</a>
            <a href="#" className="transition hover:text-white">Twitter</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
