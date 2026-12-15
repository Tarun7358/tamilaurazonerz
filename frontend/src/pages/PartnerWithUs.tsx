import { useNavigate } from 'react-router-dom';
import { Check } from 'lucide-react';
import { SPONSOR_TIERS } from '../data/site';
import PartnerMarquee from '../components/PartnerMarquee';

export default function PartnerWithUs() {
  const navigate = useNavigate();

  return (
    <div>
      <div className="mx-auto max-w-7xl px-4 py-14 lg:px-6">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#E11D2E]/40 bg-[#E11D2E]/10 px-3 py-1 text-[10px] font-bold tracking-[0.2em] text-[#FF5A65]">
            • PARTNER WITH TAZ
          </span>
          <h1 className="mt-3 text-4xl font-black uppercase tracking-tight text-white sm:text-5xl">
            FIND THE <span className="text-gradient-blood">PERFECT PLAN</span>
          </h1>
          <p className="mx-auto mt-2 max-w-xl text-sm text-zinc-400">
            Grow your brand with Tamil Aura Zonerz — managed by Aura Xtremez (AUX).
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-5">
          {SPONSOR_TIERS.map((tier) => (
            <div
              key={tier.id}
              className={`taz-card flex flex-col justify-between rounded-xl p-5 ${
                tier.highlight ? 'border-[#E11D2E] shadow-[0_0_32px_rgba(225,29,46,0.28)]' : ''
              }`}
            >
              <div>
                {tier.badge && (
                  <span className="mb-2 inline-block rounded bg-[#E11D2E] px-2 py-0.5 text-[9px] font-black text-white">
                    ★ {tier.badge}
                  </span>
                )}
                <h3 className="text-xs font-extrabold tracking-wider text-white">{tier.name}</h3>
                <div className="mt-3 flex items-baseline gap-1">
                  <span className="text-2xl font-black text-[#FF3B47]">{tier.price}</span>
                  <span className="text-[11px] text-zinc-400">{tier.cycle}</span>
                </div>
                <ul className="mt-5 space-y-2.5">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-[11px] text-zinc-300">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FF3B47]" /> {f}
                    </li>
                  ))}
                </ul>
              </div>
              <button
                onClick={() => navigate(`/partner-with-us/checkout/${tier.id}`)}
                className={`btn-chamfer mt-6 w-full py-2.5 text-[11px] font-extrabold tracking-wider ${
                  tier.highlight
                    ? 'bg-gradient-to-r from-[#FF3B47] to-[#B91C1C] text-white'
                    : 'border border-[#E11D2E]/50 bg-[#E11D2E]/10 text-[#FF5A65] hover:bg-[#E11D2E]/20'
                }`}
              >
                CHOOSE PLAN
              </button>
            </div>
          ))}
        </div>
      </div>
      <PartnerMarquee />
    </div>
  );
}
