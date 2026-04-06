import { videoAssets } from './data';

export default function VideoSection({ videoActive, videoUrl, onPlayVideo, onPlayThumb }) {
  return (
    <section className="fiu bg-[#090A0C] py-24 text-white" id="video" data-surface="dark">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.32em] text-white/60">Brand Stories</p>
            <h2 className="mt-4 text-4xl font-semibold leading-tight text-white">
              Our Work
              <span className="block text-xl font-light uppercase tracking-[-0.05em] text-white/70">In Motion</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-white/70">
            Watch how we bring ideas to life through film and digital storytelling.
          </p>
        </div>
        <div className="relative overflow-hidden rounded-[36px] border border-white/10 bg-black/60 pb-[56.25%] shadow-[0_30px_90px_rgba(0,0,0,0.35)]">
          {!videoActive && (
            <button
              type="button"
              onClick={onPlayVideo}
              className="absolute inset-0 flex flex-col items-center justify-center gap-4 rounded-[36px] bg-black/60 p-10 text-center text-white transition hover:bg-black/70"
            >
              <div className="flex h-20 w-20 items-center justify-center rounded-full border border-white/20 bg-white/10 text-3xl">
                <span>▶</span>
              </div>
              <div className="text-xl font-semibold">Everymedia — Showreel 2025</div>
              <div className="text-sm uppercase tracking-[0.28em] text-white/60">Play Agency Reel</div>
            </button>
          )}
          {videoActive && (
            <iframe
              id="vframe"
              src={videoUrl}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="absolute inset-0 h-full w-full rounded-[36px] border-0"
            />
          )}
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {videoAssets.map((item) => (
            <button
              key={item.title}
              type="button"
              onClick={() => onPlayThumb(item.url)}
              className="group relative overflow-hidden rounded-[28px] border border-white/10 bg-white/5 p-4 text-left text-white transition hover:border-white/20"
            >
              <img src={item.thumb} alt={item.title} className="h-40 w-full rounded-[24px] object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />
              <div className="absolute right-5 top-5 flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white">
                ▶
              </div>
              <div className="mt-4">
                <p className="text-xs uppercase tracking-[0.28em] text-white/60">{item.tag}</p>
                <h3 className="mt-2 text-lg font-semibold text-white">{item.title}</h3>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
