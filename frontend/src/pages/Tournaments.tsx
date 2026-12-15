import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Trophy } from 'lucide-react';

const STATUSES = ['ALL', 'OPEN', 'LIVE', 'UPCOMING', 'COMPLETED'];

export default function Tournaments() {
  const [status, setStatus] = useState('ALL');

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 lg:px-6">
      <span className="inline-flex items-center gap-2 rounded-full border border-[#E11D2E]/40 bg-[#E11D2E]/10 px-3 py-1 text-[10px] font-bold tracking-[0.2em] text-[#FF5A65]">
        • COMPETITIVE CIRCUITS
      </span>
      <h1 className="mt-3 text-4xl font-black uppercase tracking-tight text-white sm:text-5xl">
        TOURNAMENT <span className="text-gradient-blood">ARENA</span>
      </h1>
      <p className="mt-2 max-w-xl text-sm text-zinc-400">
        Official Free Fire MAX tournaments & custom circuits hosted by Tamil Aura Zonerz & AUX.
      </p>

      <div className="mt-8 flex flex-wrap items-center gap-2">
        <span className="mr-2 rounded bg-[#E11D2E]/20 px-3 py-1.5 text-[10px] font-extrabold tracking-wider text-[#FF5A65]">
          FREE FIRE MAX
        </span>
        {STATUSES.map((s) => (
          <button key={s} onClick={() => setStatus(s)} className={`rounded-lg px-4 py-1.5 text-[11px] font-extrabold tracking-wider ${status === s ? 'bg-[#E11D2E] text-white' : 'border border-white/10 bg-white/5 text-zinc-300 hover:border-[#E11D2E]/50'}`}>
            {s}
          </button>
        ))}
      </div>

      <div className="taz-card mt-10 rounded-2xl p-14 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#E11D2E]/40 bg-[#E11D2E]/15">
          <Trophy className="h-8 w-8 text-[#FF3B47]" />
        </div>
        <h3 className="mt-5 text-2xl font-black uppercase text-white">NO TOURNAMENTS AVAILABLE</h3>
        <p className="mx-auto mt-2 max-w-md text-sm text-zinc-400">
          There are currently <strong className="text-white">0 active Free Fire MAX tournaments</strong>. Upcoming brackets and squad registration slots will appear here as soon as announced.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Link to="/community" className="btn-chamfer bg-gradient-to-r from-[#FF3B47] to-[#B91C1C] px-6 py-2.5 text-xs font-extrabold tracking-wider text-white">
            GET ANNOUNCEMENT ALERTS
          </Link>
          <Link to="/partner-with-us" className="rounded border border-white/15 px-6 py-2.5 text-xs font-bold tracking-wider text-zinc-200 hover:border-[#E11D2E]/60">
            SPONSOR NEXT EVENT
          </Link>
        </div>
      </div>
    </div>
  );
}
