import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { MANAGEMENT_PARTNER, SITE } from '../data/site';

export default function PartnerMarquee() {
  const items = Array.from({ length: 6 }, (_, i) => i);
  return (
    <section className="border-y border-white/10 bg-[#0b0506] py-16">
      <div className="mx-auto max-w-7xl px-4 lg:px-6">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#E11D2E]/40 bg-[#E11D2E]/10 px-3 py-1 text-[10px] font-bold tracking-[0.2em] text-[#FF5A65]">
              • OFFICIAL ALLIANCES
            </span>
            <h2 className="mt-3 text-3xl font-extrabold uppercase tracking-tight text-white sm:text-4xl">
              MANAGEMENT & <span className="text-gradient-blood">PARTNERS</span>
            </h2>
          </div>
          <Link to="/partner-with-us" className="inline-flex items-center gap-2 text-xs font-extrabold tracking-wider text-[#FF3B47] hover:underline">
            PARTNER WITH US <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      <div className="marquee-wrap mt-10 overflow-hidden">
        <div className="marquee-track flex w-max animate-marquee items-center gap-6 px-6">
          {items.map((idx) => (
            <div key={idx} className="taz-card flex items-center gap-4 rounded-xl px-6 py-4">
              <img src={MANAGEMENT_PARTNER.logo} alt="AUX" className="h-12 w-auto object-contain" />
              <div>
                <div className="text-sm font-extrabold tracking-wider text-white">{MANAGEMENT_PARTNER.name}</div>
                <div className="text-[10px] font-semibold tracking-widest text-[#FF3B47]">{MANAGEMENT_PARTNER.fullName}</div>
              </div>
              <div className="ml-4 h-8 w-px bg-white/10" />
              <img src={SITE.logo} alt="TAZ" className="h-10 w-auto object-contain" />
              <div className="text-xs font-extrabold tracking-widest text-zinc-300">{SITE.shortTag}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-7xl px-4 lg:px-6">
        <div className="taz-card flex flex-col items-start justify-between gap-4 rounded-xl p-6 sm:flex-row sm:items-center">
          <div>
            <div className="text-xs font-bold tracking-[0.2em] text-[#FF3B47]">SPONSORSHIP OPPORTUNITIES</div>
            <h3 className="mt-1 text-xl font-extrabold text-white">WANT TO SPONSOR TAMIL AURA ZONERZ?</h3>
          </div>
          <Link to="/partner-with-us" className="btn-chamfer bg-gradient-to-r from-[#FF3B47] to-[#B91C1C] px-6 py-3 text-xs font-extrabold tracking-wider text-white">
            VIEW SPONSOR PLANS →
          </Link>
        </div>
      </div>
    </section>
  );
}
