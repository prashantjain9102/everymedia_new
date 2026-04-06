import { heroRows } from './data';

export default function HeroSection({ heroStageRef, heroBrRef, heroActionsRef }) {
  return (
    <section className="hero relative overflow-hidden" data-surface="dark">
      <div className="carousel-stage" ref={heroStageRef}>
        {heroRows.map((row, rowIndex) => (
          <div key={rowIndex} className={`row row-${rowIndex + 1}`}>
            {[...row, ...row].map((card, cardIndex) => (
              <div key={`${rowIndex}-${cardIndex}`} className="card relative overflow-hidden rounded-[30px] border border-white/10 bg-black/10 shadow-[0_24px_80px_rgba(0,0,0,0.18)]">
                <img src={card.src} alt={card.alt} className="h-full w-full object-cover object-top transition duration-500" />
                <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-black/80 via-black/10 to-transparent px-5 py-5">
                  <p className="text-[11px] uppercase tracking-[0.32em] text-white/70">{card.tag}</p>
                  <h3 className="mt-3 text-sm font-semibold uppercase tracking-[0.08em] text-white">{card.name}</h3>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
      <div className="hero-overlay" />
      <div className="hero-actions flex flex-col gap-4" ref={heroActionsRef}>
        <a href="#work" className="inline-flex rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/20">
          Our Work
        </a>
        <a href="#contact" className="inline-flex rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition hover:bg-stone-100">
          Start a Project
        </a>
      </div>
      <div className="hero-bl flex flex-col gap-4 text-white">
        <div className="text-[22px]">↓</div>
        <div className="text-xs uppercase tracking-[0.42em] text-white/60">Mumbai · Ad Agency · Est. 2010</div>
        <p className="max-w-xl text-base leading-7 text-white/80">
          Bold campaigns crafted with creative<br />intelligence — where culture meets impact
        </p>
      </div>
      <div className="hero-br" ref={heroBrRef}>
        <h1 className="text-[clamp(5rem,11vw,8rem)] font-black leading-[0.9] text-white">
          <span className="block">We Shape</span>
          <span className="block">Perception.</span>
        </h1>
      </div>
    </section>
  );
}
