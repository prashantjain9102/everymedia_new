import Link from 'next/link';

export default function Nav({ onHamburgerClick, navRef }) {
  return (
    <nav
      id="mainNav"
      ref={navRef}
      className="fixed inset-x-0 top-0 z-50 flex items-center justify-between px-6 py-5 text-stone-900 transition-colors duration-300"
    >
      <button
        className="flex h-10 w-10 items-center justify-center rounded-full border border-stone-300 bg-white/85 text-current shadow-sm transition hover:bg-white"
        onClick={onHamburgerClick}
        aria-label="Open menu"
      >
        <span className="block h-[2px] w-5 bg-current" />
        <span className="block h-[2px] w-5 bg-current mt-1.5" />
      </button>
      <a href="#" className="text-base font-semibold uppercase tracking-[0.32em] text-current">
        everymedia
      </a>
      <div className="hidden items-center gap-6 md:flex">
        <a href="#work" className="text-sm font-medium text-current transition hover:text-stone-900">
          Work
        </a>
        <a href="#services" className="text-sm font-medium text-current transition hover:text-stone-900">
          Services
        </a>
        <Link href="/about-us" className="text-sm font-medium text-current transition hover:text-stone-900">
          About
        </Link>
        <Link
          href="/contact-us"
          className="rounded-full border border-current px-4 py-2 text-sm font-semibold transition hover:bg-stone-900 hover:text-white"
        >
          Contact Us
        </Link>
      </div>
    </nav>
  );
}
