import { useState } from 'react';
import { NEWS_ITEMS } from '../data/site';

const CATS = ['ALL', 'ESPORTS', 'TEAM', 'TOURNAMENT', 'COMMUNITY'];

export default function News() {
  const [cat, setCat] = useState('ALL');
  const filtered = cat === 'ALL' ? NEWS_ITEMS : NEWS_ITEMS.filter((n) => n.category === cat);

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 lg:px-6">
      <span className="inline-flex items-center gap-2 rounded-full border border-[#E11D2E]/40 bg-[#E11D2E]/10 px-3 py-1 text-[10px] font-bold tracking-[0.2em] text-[#FF5A65]">
        • EDITORIAL & DISPATCHES
      </span>
      <h1 className="mt-3 text-4xl font-black uppercase tracking-tight text-white sm:text-5xl">
        LATEST FROM <span className="text-gradient-blood">TAZ</span>
      </h1>

      <div className="mt-8 flex flex-wrap gap-2">
        {CATS.map((c) => {
          const count = c === 'ALL' ? NEWS_ITEMS.length : NEWS_ITEMS.filter((n) => n.category === c).length;
          return (
            <button key={c} onClick={() => setCat(c)} className={`rounded-lg px-4 py-1.5 text-[11px] font-extrabold tracking-wider ${cat === c ? 'bg-[#E11D2E] text-white' : 'border border-white/10 bg-white/5 text-zinc-300'}`}>
              {c} <span className="ml-1 opacity-70">{count}</span>
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="taz-card mt-8 rounded-xl p-12 text-center text-sm text-zinc-400">No articles in this category yet.</div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {filtered.map((n) => (
            <article key={n.id} className="taz-card taz-card-hover overflow-hidden rounded-2xl">
              <div className="flex h-72 w-full items-center justify-center bg-[#070203] p-4">
                <img src={n.image} alt={n.title} className="h-full w-full object-contain" />
              </div>
              <div className="p-6">
                <div className="flex flex-wrap items-center gap-2 text-[10px] font-bold">
                  <span className="rounded bg-[#E11D2E] px-2 py-0.5 font-extrabold text-white">{n.category}</span>
                  <span className="text-zinc-500">{n.date}</span>
                  <span className="text-zinc-500">• {n.readTime}</span>
                </div>
                <h2 className="mt-3 text-xl font-black text-white">{n.title}</h2>
                <p className="mt-2 text-xs leading-relaxed text-zinc-400">{n.excerpt}</p>
                <div className="mt-4 text-[11px] font-bold text-[#FF3B47]">By {n.author}</div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
