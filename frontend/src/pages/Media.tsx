import { useState } from 'react';
import { MEDIA_ITEMS, SITE } from '../data/site';
import { Youtube } from 'lucide-react';

const FILTERS = ['ALL', 'PHOTOS', 'VIDEOS', 'HIGHLIGHTS'];

export default function Media() {
  const [filter, setFilter] = useState('ALL');
  const items = filter === 'ALL' ? MEDIA_ITEMS : MEDIA_ITEMS.filter((m) => m.category === filter);

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 lg:px-6">
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-[#E11D2E]/40 bg-[#E11D2E]/10 px-3 py-1 text-[10px] font-bold tracking-[0.2em] text-[#FF5A65]">
            • CINEMATICS & GALLERY
          </span>
          <h1 className="mt-3 text-4xl font-black uppercase tracking-tight text-white sm:text-5xl">
            TAZ <span className="text-gradient-blood">MEDIA HUB</span>
          </h1>
        </div>
        <a href={SITE.socials.youtube} target="_blank" rel="noreferrer" className="btn-chamfer inline-flex items-center gap-2 bg-gradient-to-r from-[#FF3B47] to-[#B91C1C] px-5 py-2.5 text-xs font-extrabold tracking-wider text-white">
          <Youtube className="h-4 w-4" /> VISIT YOUTUBE
        </a>
      </div>

      <div className="mt-8 flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button key={f} onClick={() => setFilter(f)} className={`rounded-lg px-4 py-1.5 text-[11px] font-extrabold tracking-wider ${filter === f ? 'bg-[#E11D2E] text-white' : 'border border-white/10 bg-white/5 text-zinc-300'}`}>
            {f}
          </button>
        ))}
      </div>

      {items.length === 0 ? (
        <div className="taz-card mt-8 rounded-xl p-12 text-center text-sm text-zinc-400">
          No {filter.toLowerCase()} uploaded yet.
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {items.map((item) => (
            <div key={item.id} className="taz-card taz-card-hover overflow-hidden rounded-xl">
              <div className="relative flex h-72 items-center justify-center bg-[#070203] p-4">
                <img src={item.image} alt={item.title} className="h-full w-full object-contain" />
                <span className="absolute left-3 top-3 rounded bg-[#E11D2E] px-2 py-0.5 text-[10px] font-extrabold text-white">{item.tag}</span>
              </div>
              <div className="p-4">
                <div className="text-[10px] font-bold tracking-widest text-zinc-500">{item.game.toUpperCase()} • {item.date}</div>
                <h3 className="mt-1 text-sm font-extrabold text-white">{item.title}</h3>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
