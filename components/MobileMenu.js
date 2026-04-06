export default function MobileMenu({ open, onClose }) {
  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col justify-between bg-white/90 px-6 pb-10 pt-8 backdrop-blur-xl transition-all duration-300 ${
        open ? 'opacity-100 pointer-events-auto translate-y-0' : 'opacity-0 pointer-events-none translate-y-3'
      }`}
      role="dialog"
      aria-modal="true"
      aria-label="Site navigation"
    >
      <div>
        <div className="mb-8 flex items-center justify-between">
          <span className="text-base font-semibold uppercase tracking-[0.32em]">
            everymedia
          </span>
          <button
            className="flex h-10 w-10 items-center justify-center rounded-full border border-stone-300 bg-white shadow-sm transition hover:bg-stone-100"
            onClick={onClose}
            aria-label="Close menu"
          >
            ✕
          </button>
        </div>
        <nav className="flex flex-col gap-4 text-3xl font-semibold text-stone-900">
          <a href="#work" onClick={onClose}>Work</a>
          <a href="#services" onClick={onClose}>Services</a>
          <a href="#about" onClick={onClose}>About</a>
          <a href="#contact" onClick={onClose}>Contact</a>
        </nav>
      </div>
      <div className="space-y-4">
        <a
          href="#contact"
          onClick={onClose}
          className="inline-flex w-full items-center justify-center rounded-full bg-stone-900 px-4 py-4 text-sm font-semibold text-white transition hover:bg-stone-800"
        >
          Start a Project →
        </a>
        <p className="text-sm font-medium uppercase tracking-[0.22em] text-stone-500">
          Mumbai's boldest ad agency · Est. 2010
        </p>
      </div>
    </div>
  );
}
