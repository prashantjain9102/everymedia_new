import { marqueeItems } from './data';

export default function MarqueeSection() {
  const repeatedItems = [...marqueeItems, ...marqueeItems];
  return (
    <div className="fiu bg-white py-10" data-surface="light">
      <div className="mx-auto max-w-7xl overflow-hidden px-6">
        <div className="mq-track flex min-w-max gap-8 text-xl font-semibold uppercase tracking-[0.24em] text-stone-900">
          {repeatedItems.map((item, index) => (
            <span key={`${item}-${index}`} className="flex items-center gap-2">
              {item}
              <span className="opacity-40">·</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
