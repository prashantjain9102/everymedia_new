import { processSteps } from './data';

export default function ProcessSection() {
  return (
    <section className="fiu bg-white py-24" data-surface="light">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-14">
          <p className="text-sm uppercase tracking-[0.32em] text-stone-500">How We Work</p>
          <h2 className="mt-4 text-4xl font-semibold leading-tight text-stone-950">
            Creative <span className="font-extrabold italic">Process</span>
          </h2>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          {processSteps.map((step) => (
            <div key={step.number} className="rounded-[32px] border border-stone-200 bg-stone-50 p-8 shadow-[0_20px_50px_rgba(15,15,15,0.06)]">
              <div className="text-3xl font-semibold text-stone-950">{step.number}</div>
              <div className="mt-4 text-xl font-semibold text-stone-950">{step.name}</div>
              <p className="mt-3 text-sm leading-7 text-stone-600">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
