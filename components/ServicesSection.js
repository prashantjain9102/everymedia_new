import { services } from './data';

export default function ServicesSection() {
  return (
    <section className="fiu bg-white py-24" id="services" data-surface="light">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-14">
          <p className="text-sm uppercase tracking-[0.32em] text-stone-500">What We Do</p>
          <h2 className="mt-4 text-4xl font-semibold leading-tight text-stone-950">
            Our <span className="font-extrabold italic">Services</span>
          </h2>
        </div>
        <div className="grid gap-8 lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.number}
              className="group relative overflow-hidden rounded-[32px] border border-stone-200 bg-white p-8 shadow-[0_24px_70px_rgba(15,15,15,0.06)] transition duration-500 hover:-translate-y-1"
            >
              <div className="text-4xl font-semibold text-stone-950">{service.number}</div>
              <h3 className="mt-6 text-2xl font-semibold text-stone-950">{service.name}</h3>
              <ul className="mt-6 space-y-3 text-sm leading-7 text-stone-600">
                {service.tags.map((tag) => (
                  <li key={tag}>• {tag}</li>
                ))}
              </ul>
              <div className="mt-8 text-2xl font-semibold text-stone-900">↗</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
