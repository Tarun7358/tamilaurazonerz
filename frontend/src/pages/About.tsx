import { Users, Shield, Instagram, Youtube } from 'lucide-react';
import { MANAGEMENT_PARTNER, SITE } from '../data/site';

export default function About() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 lg:px-6">
      <span className="inline-flex items-center gap-2 rounded-full border border-[#E11D2E]/40 bg-[#E11D2E]/10 px-3 py-1 text-[10px] font-bold tracking-[0.2em] text-[#FF5A65]">
        • ORGANIZATION PROFILE
      </span>
      <h1 className="mt-3 text-4xl font-black uppercase tracking-tight text-white sm:text-5xl">
        ABOUT <span className="text-gradient-blood">TAMIL AURA ZONERZ</span>
      </h1>
      <p className="mt-2 max-w-2xl text-sm text-zinc-400">{SITE.subSlogan}</p>

      <div className="mt-6 flex flex-wrap gap-2">
        {[
          { href: '#story', label: 'MANIFESTO & STORY' },
          { href: '#players', label: 'PRO ROSTER' },
          { href: '#teams', label: 'FOUNDERS & AUX' },
        ].map((j) => (
          <a key={j.href} href={j.href} className="rounded-lg border border-white/15 bg-white/5 px-4 py-2 text-[11px] font-extrabold tracking-wider text-zinc-200 hover:border-[#E11D2E]/60 hover:text-[#FF3B47]">
            {j.label}
          </a>
        ))}
      </div>

      {/* Story */}
      <section id="story" className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="taz-card flex items-center justify-center overflow-hidden rounded-2xl bg-[#070203] p-4 lg:col-span-5">
          <img src={SITE.logoFull} alt="TAZ" className="max-h-[360px] w-full object-contain" />
        </div>
        <div className="taz-card flex flex-col justify-center rounded-2xl p-7 lg:col-span-7">
          <div className="text-xs font-bold tracking-[0.2em] text-[#FF3B47]">{SITE.founded}</div>
          <h2 className="mt-2 text-2xl font-black text-white sm:text-3xl">{SITE.slogan}</h2>
          <p className="mt-4 text-sm leading-relaxed text-zinc-400">
            Born in 2024 in Tamil Nadu’s Free Fire MAX competitive community, Tamil Aura Zonerz (TAZ) is driven by fearless gameplay, loyal brotherhood, and professional management through Aura Xtremez (AUX).
          </p>
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              { v: '2024', l: 'FOUNDED' },
              { v: 'FF MAX', l: 'GAME' },
              { v: 'AUX', l: 'MANAGEMENT' },
              { v: 'TN / IN', l: 'REGION' },
            ].map((s) => (
              <div key={s.l} className="rounded-xl border border-white/10 bg-black/40 p-3 text-center">
                <div className="text-xl font-black text-[#FF3B47]">{s.v}</div>
                <div className="text-[9px] font-bold tracking-widest text-zinc-400">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pro Roster */}
      <section id="players" className="mt-20">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#E11D2E]/40 bg-[#E11D2E]/10 px-3 py-1 text-[10px] font-bold tracking-[0.2em] text-[#FF5A65]">
          • ACTIVE LINEUP
        </span>
        <h2 className="mt-3 text-3xl font-black uppercase text-white sm:text-4xl">
          PRO <span className="text-gradient-blood">ATHLETES</span>
        </h2>
        <div className="taz-card mt-6 rounded-2xl p-12 text-center">
          <Users className="mx-auto h-10 w-10 text-[#FF3B47]" />
          <h3 className="mt-4 text-xl font-extrabold text-white">ROSTER REVEAL COMING SOON</h3>
          <p className="mx-auto mt-2 max-w-md text-xs text-zinc-400">
            Our official Free Fire MAX squad lineup will be revealed soon.
          </p>
        </div>
      </section>

      {/* Leadership & Management (AUX) */}
      <section id="teams" className="mt-20">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#E11D2E]/40 bg-[#E11D2E]/10 px-3 py-1 text-[10px] font-bold tracking-[0.2em] text-[#FF5A65]">
          • LEADERSHIP & MANAGEMENT
        </span>
        <h2 className="mt-3 text-3xl font-black uppercase text-white sm:text-4xl">
          FOUNDERS & <span className="text-gradient-blood">TEAM AUX</span>
        </h2>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          {/* TAZ Founder */}
          <div className="taz-card overflow-hidden rounded-2xl">
            <img
              src={SITE.founderPhoto}
              alt={SITE.founderTitle}
              className="h-80 w-full object-cover object-[center_28%]"
            />
            <div className="p-6">
              <div className="inline-flex items-center gap-1.5 text-[10px] font-bold tracking-widest text-[#FF3B47]">
                <Shield className="h-3.5 w-3.5" /> FOUNDER • TAZ
              </div>
              <h3 className="mt-2 text-xl font-black text-white">{SITE.founderTitle}</h3>
              <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                Founder of Tamil Aura Zonerz (TAZ), leading team vision, competitive identity, and Free Fire MAX community growth.
              </p>
            </div>
          </div>

          {/* AUX Founder / Management Head */}
          <div className="taz-card overflow-hidden rounded-2xl">
            <img
              src={MANAGEMENT_PARTNER.founderPhoto}
              alt={MANAGEMENT_PARTNER.founderTitle}
              className="h-80 w-full object-cover object-top"
            />
            <div className="p-6">
              <div className="inline-flex items-center gap-1.5 text-[10px] font-bold tracking-widest text-[#FF3B47]">
                <Shield className="h-3.5 w-3.5" /> FOUNDER • MANAGEMENT HEAD
              </div>
              <h3 className="mt-2 text-xl font-black text-white">{MANAGEMENT_PARTNER.founderTitle}</h3>
              <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                Directing TAZ operations, sponsorships, branding, and Free Fire MAX tournament circuits under Aura Xtremez.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <a href={SITE.socials.instagram} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-bold text-white hover:border-[#E11D2E]/60">
                  <Instagram className="h-3.5 w-3.5 text-[#FF3B47]" /> {SITE.socials.instagramHandle}
                </a>
                <a href={SITE.socials.youtube} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-bold text-white hover:border-[#E11D2E]/60">
                  <Youtube className="h-3.5 w-3.5 text-[#FF3B47]" /> YouTube
                </a>
              </div>
            </div>
          </div>

          {/* AUX Partner Logo */}
          <div className="taz-card overflow-hidden rounded-2xl">
            <div className="flex h-80 w-full items-center justify-center bg-[#070203] p-6">
              <img src={MANAGEMENT_PARTNER.logo} alt="Aura Xtremez" className="h-full w-full object-contain drop-shadow-[0_0_24px_rgba(255,170,0,0.35)]" />
            </div>
            <div className="p-6">
              <div className="text-[10px] font-bold tracking-widest text-[#FF3B47]">
                OFFICIAL MANAGEMENT PARTNER • SINCE {MANAGEMENT_PARTNER.since}
              </div>
              <h3 className="mt-2 text-xl font-black text-white">
                {MANAGEMENT_PARTNER.name} — {MANAGEMENT_PARTNER.fullName}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-zinc-400">{MANAGEMENT_PARTNER.bio}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
