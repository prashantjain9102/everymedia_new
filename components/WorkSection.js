import { projects, miniProjects } from './data';

export default function WorkSection() {
  return (
    <section className="fiu bg-white py-24" id="work" data-surface="light">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-14 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.32em] text-stone-500">Our Projects</p>
            <h2 className="mt-4 text-4xl font-semibold leading-tight text-stone-950">
              Exceptional <span className="font-extrabold italic">Projects</span>
            </h2>
          </div>
          <a href="#" className="text-sm font-semibold uppercase tracking-[0.32em] text-stone-900 transition hover:text-stone-700">
            Explore All →
          </a>
        </div>
        <div className="grid gap-6 xl:grid-cols-[1.35fr_0.9fr]">
          <div className="relative min-h-[520px] overflow-hidden rounded-[36px] border border-stone-200 bg-stone-100 shadow-[0_24px_70px_rgba(15,15,15,0.08)]">
            <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${projects[0].bg})` }} />
            <div className="absolute inset-0 bg-black/45" />
            <span className="absolute right-6 top-6 text-3xl font-bold text-white">↗</span>
            <div className="absolute bottom-8 left-8 right-8 text-white">
              <div className="text-sm uppercase tracking-[0.32em] text-stone-200">{projects[0].tag}</div>
              <h3 className="mt-3 text-3xl font-semibold">{projects[0].name}</h3>
              <p className="mt-4 max-w-lg text-sm leading-7 text-white/80">{projects[0].desc}</p>
            </div>
          </div>
          <div className="grid gap-6">
            {[projects[1], projects[2]].map((project, index) => (
              <div
                key={project.name}
                className="relative min-h-[248px] overflow-hidden rounded-[32px] border border-stone-200 bg-stone-100 shadow-[0_18px_50px_rgba(15,15,15,0.06)]"
                style={index === 0 ? { marginBottom: 2 } : undefined}
              >
                <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${project.bg})` }} />
                <div className="absolute inset-0 bg-black/35" />
                <span className="absolute right-5 top-5 text-2xl font-bold text-white">↗</span>
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <div className="text-xs uppercase tracking-[0.3em] text-stone-200">{project.tag}</div>
                  <h3 className="mt-3 text-2xl font-semibold">{project.name}</h3>
                  <p className="mt-3 text-sm leading-6 text-white/80">{project.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-10 grid gap-6 lg:grid-cols-4">
          {miniProjects.map((project) => (
            <div key={project.name} className="relative overflow-hidden rounded-[32px] border border-stone-200 bg-stone-100 shadow-[0_18px_50px_rgba(15,15,15,0.06)]">
              <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${project.bg})` }} />
              <div className="absolute inset-0 bg-black/35" />
              <div className="relative p-6 text-white">
                <div className="text-xs uppercase tracking-[0.3em] text-stone-200">{project.tag}</div>
                <h3 className="mt-3 text-xl font-semibold">{project.name}</h3>
                <p className="mt-3 text-sm leading-6 text-white/80">{project.desc}</p>
              </div>
            </div>
          ))}
          <div className="flex min-h-[280px] items-center justify-center rounded-[32px] border border-stone-200 bg-stone-100 p-10 text-center">
            <div>
              <div className="text-[48px] font-serif italic text-stone-950">450+</div>
              <div className="mt-3 text-[9px] uppercase tracking-[0.3em] text-stone-500">Total Projects</div>
              <a href="#" className="mt-6 inline-block border-b border-stone-300 pb-1 text-[9px] font-semibold uppercase tracking-[0.3em] text-stone-950 transition hover:text-stone-700">
                View All →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
