import { clients } from './data';

export default function ClientsSection() {
  return (
    <section className="fiu bg-white py-24" data-surface="light">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-10">
          <p className="text-sm uppercase tracking-[0.32em] text-stone-500">Our Clients</p>
          <h2 className="mt-4 text-4xl font-semibold leading-tight text-stone-950">
            Our Success <span className="font-extrabold italic">Stories</span>
          </h2>
        </div>
        <div className="overflow-hidden rounded-[32px] border border-stone-200 bg-stone-100/80 py-6">
          <div className="clients-track flex min-w-max gap-6 px-6">
            {clients.concat(clients).map((client, index) => (
              <div key={`${client.alt}-${index}`} className="flex h-20 w-40 items-center justify-center rounded-3xl bg-white/90 shadow-sm">
                <img src={client.src} alt={client.alt} className="h-10 object-contain" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
