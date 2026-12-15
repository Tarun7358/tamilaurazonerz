import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Flame, Trophy, Users, Instagram, Youtube } from 'lucide-react';
import { MANAGEMENT_PARTNER, MEDIA_ITEMS, SITE } from '../data/site';
import PartnerMarquee from '../components/PartnerMarquee';

export default function Home() {
  const [orgTab, setOrgTab] = useState<'story' | 'roster' | 'team'>('story');

  return (
    <div className="bg-[#060304]">
      {/* HERO */}
      <section className="taz-grid-bg relative overflow-hidden border-b border-white/10">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 py-16 lg:grid-cols-12 lg:px-6 lg:py-24">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#E11D2E]/50 bg-[#E11D2E]/15 px-3.5 py-1.5 text-[10px] font-bold tracking-[0.22em] text-[#FF5A65]">
              <Flame className="h-3.5 w-3.5" />
              {SITE.name} • {SITE.founded} • {SITE.game.toUpperCase()}
            </span>

            <h1 className="mt-6 text-4xl font-black uppercase leading-[1.02] tracking-tight text-white sm:text-6xl lg:text-[68px]">
              TAMIL AURA <span className="text-gradient-blood">ZONERZ</span>
              <span className="mt-2 block text-2xl font-extrabold tracking-wide text-[#E8DFD5] sm:text-4xl">
                {SITE.slogan}
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
              {SITE.subSlogan}
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <div className="taz-card inline-flex items-center gap-2.5 rounded-lg px-4 py-2.5">
                <Trophy className="h-4 w-4 text-[#FF3B47]" />
                <span className="text-[11px] font-extrabold tracking-wider text-white">
                  {SITE.game.toUpperCase()} EXCLUSIVE
                </span>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/tournaments"
                className="btn-chamfer inline-flex items-center gap-2 bg-gradient-to-r from-[#FF3B47] to-[#B91C1C] px-6 py-3.5 text-xs font-extrabold tracking-wider text-white transition hover:brightness-110"
              >
                EXPLORE TOURNAMENTS <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/community"
                className="btn-chamfer inline-flex items-center gap-2 border border-[#E11D2E]/60 bg-[#E11D2E]/10 px-6 py-3.5 text-xs font-extrabold tracking-wider text-[#FF5A65] transition hover:bg-[#E11D2E]/20"
              >
                JOIN TAZ <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="relative flex items-center justify-center lg:col-span-5">
            <div className="absolute h-72 w-72 rounded-full bg-gradient-to-tr from-[#991B1B]/45 via-[#E11D2E]/30 to-transparent blur-3xl sm:h-96 sm:w-96" />
            <div className="relative flex flex-col items-center">
              <img
                src={SITE.logo}
                alt="Tamil Aura Zonerz Crest"
                className="animate-float w-64 drop-shadow-[0_0_48px_rgba(225,29,46,0.6)] sm:w-80"
              />
              <div className="taz-card mt-5 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[10px] font-bold tracking-[0.2em] text-[#FF5A65]">
                <span className="h-2 w-2 rounded-full bg-[#FF3B47] shadow-[0_0_8px_#FF3B47]" />
                {SITE.shortTag} ESPORTS • {SITE.game.toUpperCase()}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PARTNER MARQUEE */}
      <PartnerMarquee />

      {/* TABBED ORG HUB */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#E11D2E]/40 bg-[#E11D2E]/10 px-3 py-1 text-[10px] font-bold tracking-[0.2em] text-[#FF5A65]">
                • ORGANIZATION HUB
              </span>
              <h2 className="mt-3 text-3xl font-black uppercase text-white sm:text-5xl">
                ABOUT <span className="text-gradient-blood">TAZ</span>
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                { id: 'story', label: 'MANIFESTO & STORY' },
                { id: 'roster', label: 'PRO ROSTER' },
                { id: 'team', label: 'MANAGEMENT (AUX)' },
              ].map((t) => (
                <button
                  key={t.id}
                  onClick={() => setOrgTab(t.id as any)}
                  className={`rounded-lg px-4 py-2 text-[11px] font-extrabold tracking-wider transition ${
                    orgTab === t.id
                      ? 'bg-[#E11D2E] text-white'
                      : 'border border-white/10 bg-white/5 text-zinc-300 hover:border-[#E11D2E]/50'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10">
            {orgTab === 'story' && (
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                <div className="taz-card flex items-center justify-center overflow-hidden rounded-2xl bg-[#070203] p-4 lg:col-span-5">
                  <img src={SITE.logoFull} alt="TAZ Identity" className="max-h-[360px] w-full object-contain" />
                </div>
                <div className="flex flex-col justify-between lg:col-span-7">
                  <div>
                    <h3 className="text-2xl font-extrabold text-white">
                      Built for Tamil Nadu & Indian Free Fire MAX Competitors.
                    </h3>
                    <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                      Founded in 2024, Tamil Aura Zonerz (TAZ) unites relentless competitive energy with structured management powered by Aura Xtremez (AUX). From custom circuits to roster development, TAZ stands for discipline and dominance.
                    </p>
                    <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-4">
                      {[
                        { val: '2024', lbl: 'ESTABLISHED' },
                        { val: 'FF MAX', lbl: 'PRIMARY TITLE' },
                        { val: 'AUX', lbl: 'MANAGEMENT' },
                        { val: '0', lbl: 'OPEN TOURNEYS' },
                      ].map((s) => (
                        <div key={s.lbl} className="taz-card rounded-xl p-4 text-center">
                          <div className="text-2xl font-black text-[#FF3B47]">{s.val}</div>
                          <div className="mt-1 text-[10px] font-bold tracking-widest text-zinc-400">{s.lbl}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <Link to="/about" className="btn-chamfer bg-gradient-to-r from-[#FF3B47] to-[#B91C1C] px-5 py-2.5 text-xs font-extrabold tracking-wider text-white">
                      FULL ORGANIZATION PROFILE →
                    </Link>
                    <Link to="/about#teams" className="rounded border border-white/15 px-5 py-2.5 text-xs font-bold tracking-wider text-zinc-200 hover:border-[#E11D2E]/60">
                      MEET FOUNDERS & AUX
                    </Link>
                  </div>
                </div>
              </div>
            )}

            {orgTab === 'roster' && (
              <div className="taz-card rounded-2xl p-12 text-center">
                <Users className="mx-auto h-10 w-10 text-[#FF3B47]" />
                <h3 className="mt-4 text-xl font-extrabold text-white">PRO ROSTER ANNOUNCING SOON</h3>
                <p className="mx-auto mt-2 max-w-md text-xs text-zinc-400">
                  Our official Free Fire MAX lineup details are being finalized. Follow our socials for the full reveal.
                </p>
              </div>
            )}

            {orgTab === 'team' && (
              <div className="taz-card grid grid-cols-1 gap-6 rounded-2xl p-6 md:grid-cols-12 md:items-center">
                <div className="md:col-span-4">
                  <img
                    src={MANAGEMENT_PARTNER.founderPhoto}
                    alt={MANAGEMENT_PARTNER.founderTitle}
                    className="h-80 w-full rounded-xl object-cover object-top"
                  />
                </div>
                <div className="md:col-span-8">
                  <div className="flex items-center gap-3">
                    <img src={MANAGEMENT_PARTNER.logo} alt="AUX" className="h-14 w-auto object-contain" />
                    <div>
                      <div className="text-xs font-bold tracking-[0.2em] text-[#FF3B47]">
                        {MANAGEMENT_PARTNER.role.toUpperCase()}
                      </div>
                      <h3 className="text-2xl font-black text-white">
                        {MANAGEMENT_PARTNER.name} — {MANAGEMENT_PARTNER.fullName}
                      </h3>
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-zinc-400">{MANAGEMENT_PARTNER.bio}</p>
                  <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-3">
                    {MANAGEMENT_PARTNER.highlights.map((h) => (
                      <li key={h} className="rounded-lg border border-white/10 bg-black/40 p-3 text-xs font-semibold text-zinc-200">{h}</li>
                    ))}
                  </ul>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <a href={SITE.socials.instagram} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded border border-white/15 bg-white/5 px-4 py-2 text-xs font-bold text-white hover:border-[#E11D2E]/60">
                      <Instagram className="h-4 w-4 text-[#FF3B47]" /> {SITE.socials.instagramHandle}
                    </a>
                    <a href={SITE.socials.youtube} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded border border-white/15 bg-white/5 px-4 py-2 text-xs font-bold text-white hover:border-[#E11D2E]/60">
                      <Youtube className="h-4 w-4 text-[#FF3B47]" /> {SITE.socials.youtubeHandle}
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* MEDIA PREVIEW */}
      <section className="border-t border-white/10 bg-[#0b0506] py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <div className="flex items-end justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#E11D2E]/40 bg-[#E11D2E]/10 px-3 py-1 text-[10px] font-bold tracking-[0.2em] text-[#FF5A65]">
                • MEDIA HUB
              </span>
              <h2 className="mt-3 text-3xl font-black uppercase text-white sm:text-4xl">
                HIGHLIGHTS & <span className="text-gradient-blood">GALLERY</span>
              </h2>
            </div>
            <Link to="/media" className="text-xs font-extrabold tracking-wider text-[#FF3B47] hover:underline">
              VIEW ALL →
            </Link>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {MEDIA_ITEMS.map((item) => (
              <Link key={item.id} to="/media" className="taz-card taz-card-hover group overflow-hidden rounded-xl">
                <div className="relative flex h-72 items-center justify-center overflow-hidden bg-[#070203] p-4">
                  <img src={item.image} alt={item.title} className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105" />
                  <span className="absolute left-3 top-3 rounded bg-[#E11D2E] px-2.5 py-0.5 text-[10px] font-extrabold text-white">
                    {item.tag}
                  </span>
                </div>
                <div className="p-5">
                  <div className="text-[10px] font-bold tracking-widest text-zinc-500">{item.game.toUpperCase()} • {item.date}</div>
                  <h3 className="mt-1 text-base font-extrabold text-white group-hover:text-[#FF3B47]">{item.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
