import { statsTicker } from './data';

export default function StatsBar() {
  const repeatedItems = [...statsTicker, ...statsTicker];
  return (
    <div className="bg-black text-white">
      <div className="mx-auto flex max-w-7xl items-center gap-8 overflow-hidden px-6 py-6">
        <div className="flex animate-marquee gap-10 whitespace-nowrap">
          {repeatedItems.map((item, index) => (
            <span key={`${item}-${index}`} className="text-sm uppercase tracking-[0.3em] text-white/80">
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
