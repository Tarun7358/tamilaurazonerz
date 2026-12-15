import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Check, Lock, ShieldCheck } from 'lucide-react';
import { SPONSOR_TIERS } from '../data/site';

export default function PartnerCheckout() {
  const { planId } = useParams();
  const navigate = useNavigate();
  const plan = SPONSOR_TIERS.find((t) => t.id === (planId || '').toLowerCase()) || SPONSOR_TIERS[2];
  const [notice, setNotice] = useState('');

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 lg:px-6">
      <Link to="/partner-with-us" className="inline-flex items-center gap-2 text-xs font-bold tracking-wider text-zinc-400 hover:text-[#FF3B47]">
        <ArrowLeft className="h-4 w-4" /> BACK TO SPONSOR PLANS
      </Link>

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="taz-card rounded-2xl p-6 sm:p-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#E11D2E]/40 bg-[#E11D2E]/10 px-3 py-1 text-[10px] font-bold tracking-[0.2em] text-[#FF5A65]">
              • SPONSORSHIP CHECKOUT
            </span>
            <h1 className="mt-4 text-2xl font-black uppercase text-white sm:text-3xl">{plan.name}</h1>
            <div className="mt-4 flex items-baseline gap-2 rounded-xl border border-[#E11D2E]/30 bg-[#E11D2E]/10 px-4 py-3">
              <span className="text-3xl font-black text-[#FF3B47]">{plan.price}</span>
              <span className="text-xs font-semibold text-zinc-400">{plan.cycle}</span>
            </div>
            <div className="mt-5 flex flex-wrap gap-1.5">
              {SPONSOR_TIERS.map((t) => (
                <button key={t.id} type="button" onClick={() => navigate(`/partner-with-us/checkout/${t.id}`)} className={`rounded-md px-3 py-1.5 text-[10px] font-extrabold tracking-wider ${t.id === plan.id ? 'bg-[#E11D2E] text-white' : 'border border-white/10 bg-white/5 text-zinc-300'}`}>
                  {t.name.replace(' PARTNER', '')}
                </button>
              ))}
            </div>
            <ul className="mt-6 space-y-2.5">
              {plan.features.map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-xs text-zinc-200">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#FF3B47]" /> {f}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex items-center gap-2 rounded-lg border border-white/10 bg-black/40 p-3 text-[11px] text-zinc-400">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#FF3B47]" />
              Secured by <strong className="text-white">Razorpay</strong> (connect backend when ready)
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setNotice('UI Preview Mode — connect the local backend (/backend) to activate live Razorpay payments.');
            }}
            className="taz-card rounded-2xl p-6 sm:p-8"
          >
            <h2 className="text-xl font-black uppercase text-white sm:text-2xl">
              PARTNER <span className="text-gradient-blood">DETAILS</span>
            </h2>
            <p className="mt-1 text-xs text-zinc-400">Enter brand details below to proceed with Razorpay checkout.</p>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <input required placeholder="Brand / Organization Name *" className="rounded-lg border border-white/15 bg-black/60 px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#E11D2E]" />
              <input required placeholder="Contact Person Name *" className="rounded-lg border border-white/15 bg-black/60 px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#E11D2E]" />
              <input required type="email" placeholder="Business Email *" className="rounded-lg border border-white/15 bg-black/60 px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#E11D2E]" />
              <input required placeholder="WhatsApp / Phone *" className="rounded-lg border border-white/15 bg-black/60 px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#E11D2E]" />
              <input placeholder="Instagram Handle" className="rounded-lg border border-white/15 bg-black/60 px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#E11D2E]" />
              <input placeholder="Website URL (Optional)" className="rounded-lg border border-white/15 bg-black/60 px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#E11D2E]" />
            </div>
            <textarea rows={3} placeholder="Campaign notes / logo link..." className="mt-4 w-full rounded-lg border border-white/15 bg-black/60 px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#E11D2E]" />
            {notice && (
              <div className="mt-4 rounded-lg border border-[#E11D2E]/40 bg-[#E11D2E]/10 px-4 py-2.5 text-xs font-semibold text-[#FF8A92]">
                {notice}
              </div>
            )}
            <button type="submit" className="btn-chamfer mt-6 flex w-full items-center justify-center gap-2 bg-gradient-to-r from-[#FF3B47] to-[#B91C1C] py-3.5 text-xs font-extrabold tracking-wider text-white">
              <Lock className="h-4 w-4" /> PAY {plan.price} VIA RAZORPAY
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
