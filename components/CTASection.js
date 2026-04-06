export default function CTASection() {
  return (
    <section className="fiu bg-white py-24" id="contact" data-surface="light">
      <div className="mx-auto max-w-5xl px-6 text-center">
        <h2 className="text-5xl font-semibold leading-tight tracking-tight text-stone-950">
          <span className="block">Let's Shape</span>
          <span className="block">Perception</span>
          <span className="block">Together</span>
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-stone-600">
          Ready to build a campaign that leaves a lasting mark? Let's talk about what's possible for your brand.
        </p>
        <a
          href="https://everymedia-technologies.webflow.io/contact"
          className="mt-10 inline-flex rounded-full bg-stone-900 px-8 py-4 text-sm font-semibold uppercase tracking-[0.28em] text-white transition hover:bg-stone-800"
        >
          Start a Project →
        </a>
      </div>
    </section>
  );
}
