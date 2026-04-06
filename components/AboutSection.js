import { aboutStats } from './data';

export default function AboutSection() {
  return (
    <section className="fiu bg-white py-24" id="about" data-surface="light">
      <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <div className="overflow-hidden rounded-[32px] border border-stone-200 bg-stone-100 shadow-[0_24px_70px_rgba(15,15,15,0.07)]">
          <img
            src="modern_creative_agency_workspace_1775311679133.png"
            alt="Everymedia Creative Workspace"
            className="h-full w-full object-cover"
          />
        </div>
        <div>
          <p className="text-sm uppercase tracking-[0.32em] text-stone-500">About Us</p>
          <h2 className="mt-4 text-4xl font-semibold leading-tight text-stone-950">
            More Than <span className="font-extrabold italic">A Campaign</span>
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-8 text-stone-700">
            We don't just build campaigns — we shape perception. As a digital consultancy, we craft bold and meaningful experiences that help brands find their voice, connect deeply, and lead with purpose.
            <br />
            <br />
            At the heart of everything we do is the powerful blend of creativity and innovation. We transform ideas into impactful solutions by pushing boundaries and embracing new technologies.
          </p>
          <a
            href="#"
            className="mt-8 inline-flex rounded-full border border-stone-900 px-6 py-3 text-sm font-semibold uppercase tracking-[0.28em] text-stone-900 transition hover:bg-stone-900 hover:text-white"
          >
            Learn Our Story →
          </a>
          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {aboutStats.map((stat) => (
              <div key={stat.label} className="space-y-2">
                <div className="text-3xl font-semibold text-stone-950">{stat.value}</div>
                <div className="text-sm uppercase tracking-[0.24em] text-stone-500">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
