import { useState } from 'react';
import { Instagram, Youtube, MessageSquare, Mail, Copy, Check, ExternalLink } from 'lucide-react';
import { SITE } from '../data/site';

export default function Community() {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard?.writeText(SITE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const channels = [
    { icon: MessageSquare, tag: 'OFFICIAL SERVER', title: 'Discord Community', handle: 'Tamil Aura Zonerz (TAZ)', desc: 'Scrim rooms, tournament announcements, tryouts, and voice hangouts.', href: SITE.socials.discord, cta: 'JOIN DISCORD' },
    { icon: Instagram, tag: 'SOCIAL FEED', title: 'Instagram', handle: SITE.socials.instagramHandle, desc: 'Match posters, reels, announcements, and sponsorship DMs.', href: SITE.socials.instagram, cta: 'FOLLOW ON INSTAGRAM' },
    { icon: Youtube, tag: 'BROADCAST HUB', title: 'YouTube', handle: SITE.socials.youtubeHandle, desc: 'Free Fire MAX livestreams, clutches, highlights, and tournament VODs.', href: SITE.socials.youtube, cta: 'SUBSCRIBE' },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 lg:px-6">
      <span className="inline-flex items-center gap-2 rounded-full border border-[#E11D2E]/40 bg-[#E11D2E]/10 px-3 py-1 text-[10px] font-bold tracking-[0.2em] text-[#FF5A65]">
        • TAMIL NADU GAMING GUILD
      </span>
      <h1 className="mt-3 text-4xl font-black uppercase tracking-tight text-white sm:text-5xl">
        JOIN THE <span className="text-gradient-blood">COMMUNITY</span>
      </h1>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
        {channels.map((ch) => (
          <div key={ch.title} className="taz-card taz-card-hover flex flex-col justify-between rounded-2xl p-6">
            <div>
              <div className="flex items-center justify-between">
                <div className="rounded-xl bg-[#E11D2E]/15 p-3 text-[#FF3B47]"><ch.icon className="h-6 w-6" /></div>
                <span className="text-[10px] font-bold tracking-widest text-zinc-500">{ch.tag}</span>
              </div>
              <h3 className="mt-5 text-xl font-black text-white">{ch.title}</h3>
              <div className="text-xs font-bold text-[#FF3B47]">{ch.handle}</div>
              <p className="mt-3 text-xs leading-relaxed text-zinc-400">{ch.desc}</p>
            </div>
            <a href={ch.href} target="_blank" rel="noreferrer" className="btn-chamfer mt-6 inline-flex w-full items-center justify-center gap-2 bg-gradient-to-r from-[#FF3B47] to-[#B91C1C] py-2.5 text-[11px] font-extrabold tracking-wider text-white">
              {ch.cta} <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        ))}
      </div>

      <div className="taz-card mt-10 flex flex-col items-start justify-between gap-6 rounded-2xl p-7 sm:flex-row sm:items-center">
        <div className="flex items-start gap-4">
          <div className="rounded-xl bg-[#E11D2E]/15 p-3 text-[#FF3B47]"><Mail className="h-6 w-6" /></div>
          <div>
            <div className="text-[10px] font-bold tracking-[0.2em] text-[#FF3B47]">OFFICIAL & COMMERCIAL DESK</div>
            <h3 className="mt-1 text-xl font-extrabold text-white">{SITE.email}</h3>
            <p className="text-xs text-zinc-400">For sponsorships, collaborations, and Free Fire MAX inquiries.</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <button onClick={copyEmail} className="inline-flex items-center gap-2 rounded border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-bold text-white hover:border-[#E11D2E]/60">
            {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
            {copied ? 'COPIED!' : 'COPY EMAIL'}
          </button>
          <a href={`mailto:${SITE.email}`} className="btn-chamfer bg-gradient-to-r from-[#FF3B47] to-[#B91C1C] px-5 py-2.5 text-xs font-extrabold tracking-wider text-white">
            SEND EMAIL
          </a>
        </div>
      </div>
    </div>
  );
}
