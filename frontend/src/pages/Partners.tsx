import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight, Instagram } from 'lucide-react';
import { MANAGEMENT_PARTNER, SITE } from '../data/site';

export default function Partners() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 lg:px-6">
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-[#E11D2E]/40 bg-[#E11D2E]/10 px-3 py-1 text-[10px] font-bold tracking-[0.2em] text-[#FF5A65]">
            • SPONSORSHIP & MANAGEMENT
          </span>
          <h1 className="mt-3 text-4xl font-black uppercase tracking-tight text-white sm:text-5xl">
            OUR <span className="text-gradient-blood">PARTNERS</span>
          </h1>
          <p className="mt-2 max-w-xl text-sm text-zinc-400">
            Official management alliances powering Tamil Aura Zonerz in Free Fire MAX esports.
          </p>
        </div>
        <Link to="/partner-with-us" className="btn-chamfer inline-flex items-center gap-2 bg-gradient-to-r from-[#FF3B47] to-[#B91C1C] px-5 py-2.5 text-xs font-extrabold tracking-wider text-white">
          BECOME A PARTNER <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="taz-card mt-10 grid grid-cols-1 gap-8 rounded-2xl p-6 md:grid-cols-12 md:items-center md:p-8">
        <div className="flex items-center justify-center rounded-xl bg-[#070203] p-6 md:col-span-4">
          <img src={MANAGEMENT_PARTNER.logo} alt="AUX Logo" className="max-h-64 w-full object-contain drop-shadow-[0_0_24px_rgba(255,170,0,0.4)]" />
        </div>
        <div className="md:col-span-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded bg-[#E11D2E] px-2.5 py-0.5 text-[10px] font-extrabold text-white">
              <CheckCircle2 className="h-3 w-3" /> VERIFIED MANAGEMENT PARTNER
            </span>
            <span className="rounded border border-white/15 px-2.5 py-0.5 text-[10px] font-bold text-zinc-300">
              SINCE {MANAGEMENT_PARTNER.since}
            </span>
          </div>
          <h2 className="mt-4 text-3xl font-black text-white">
            {MANAGEMENT_PARTNER.name} — {MANAGEMENT_PARTNER.fullName}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">{MANAGEMENT_PARTNER.bio}</p>
          <ul className="mt-5 space-y-2">
            {MANAGEMENT_PARTNER.highlights.map((h) => (
              <li key={h} className="flex items-center gap-2 text-xs font-semibold text-zinc-200">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#FF3B47]" /> {h}
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/about#teams" className="btn-chamfer bg-gradient-to-r from-[#FF3B47] to-[#B91C1C] px-5 py-2.5 text-xs font-extrabold tracking-wider text-white">
              MEET MANAGEMENT →
            </Link>
            <a href={SITE.socials.instagram} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded border border-white/15 bg-white/5 px-5 py-2.5 text-xs font-bold text-white hover:border-[#E11D2E]/60">
              <Instagram className="h-4 w-4 text-[#FF3B47]" /> CONTACT
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
