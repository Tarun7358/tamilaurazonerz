import { Link } from 'react-router-dom';
import { ArrowUp, Instagram, Youtube, Mail, MessageSquare } from 'lucide-react';
import { MANAGEMENT_PARTNER, SITE } from '../data/site';
import { useAuth } from '../context/AuthContext';

export default function Footer() {
  const { openAuthModal } = useAuth();

  return (
    <footer className="border-t border-white/10 bg-[#050203] pt-14 text-zinc-400">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 pb-12 md:grid-cols-2 lg:grid-cols-4 lg:px-6">
        <div>
          <div className="flex items-center gap-3">
            <img src={SITE.logo} alt="TAZ" className="h-12 w-auto" />
            <div>
              <div className="text-base font-extrabold tracking-wider text-white">
                TAMIL AURA <span className="text-[#FF3B47]">ZONERZ</span>
              </div>
              <div className="text-[10px] font-semibold tracking-[0.2em] text-zinc-500">
                {SITE.game.toUpperCase()} • {SITE.founded}
              </div>
            </div>
          </div>
          <p className="mt-4 text-xs leading-relaxed text-zinc-400">{SITE.subSlogan}</p>
          <a href={`mailto:${SITE.email}`} className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-[#FF3B47] hover:underline">
            <Mail className="h-3.5 w-3.5" /> {SITE.email}
          </a>
          <div className="mt-4 flex items-center gap-2.5">
            <a href={SITE.socials.instagram} target="_blank" rel="noreferrer" className="flex h-9 w-9 items-center justify-center rounded border border-white/10 bg-white/5 text-zinc-200 hover:border-[#E11D2E]/70 hover:text-[#FF3B47]" aria-label="Instagram"><Instagram className="h-4 w-4" /></a>
            <a href={SITE.socials.youtube} target="_blank" rel="noreferrer" className="flex h-9 w-9 items-center justify-center rounded border border-white/10 bg-white/5 text-zinc-200 hover:border-[#E11D2E]/70 hover:text-[#FF3B47]" aria-label="YouTube"><Youtube className="h-4 w-4" /></a>
            <a href={SITE.socials.discord} target="_blank" rel="noreferrer" className="flex h-9 w-9 items-center justify-center rounded border border-white/10 bg-white/5 text-zinc-200 hover:border-[#E11D2E]/70 hover:text-[#FF3B47]" aria-label="Discord"><MessageSquare className="h-4 w-4" /></a>
          </div>
        </div>

        <div>
          <h4 className="text-xs font-extrabold tracking-[0.2em] text-white">ARENA</h4>
          <ul className="mt-4 space-y-2.5 text-xs font-medium">
            <li><Link to="/tournaments" className="hover:text-[#FF3B47]">Free Fire MAX Tournaments</Link></li>
            <li><Link to="/media" className="hover:text-[#FF3B47]">Media & Gallery</Link></li>
            <li><Link to="/news" className="hover:text-[#FF3B47]">News & Dispatches</Link></li>
            <li><Link to="/community" className="hover:text-[#FF3B47]">Official Community</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-extrabold tracking-[0.2em] text-white">ORGANIZATION</h4>
          <ul className="mt-4 space-y-2.5 text-xs font-medium">
            <li><Link to="/about" className="hover:text-[#FF3B47]">About TAZ</Link></li>
            <li><Link to="/about#players" className="hover:text-[#FF3B47]">Pro Roster</Link></li>
            <li><Link to="/about#teams" className="hover:text-[#FF3B47]">Management (AUX)</Link></li>
            <li><Link to="/partners" className="hover:text-[#FF3B47]">Brand Partners</Link></li>
            <li><Link to="/partner-with-us" className="hover:text-[#FF3B47]">Partner With Us</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-extrabold tracking-[0.2em] text-white">MANAGEMENT & PORTAL</h4>
          <div className="taz-card mt-4 rounded-lg p-3">
            <div className="flex items-center gap-3">
              <img src={MANAGEMENT_PARTNER.logo} alt="AUX" className="h-14 w-auto object-contain" />
              <div>
                <div className="text-[11px] font-extrabold text-white">AURA XTREMEZ</div>
                <div className="text-[10px] text-[#FF3B47]">Management Partner</div>
                <Link to="/partners" className="mt-1 inline-block text-[10px] font-bold underline hover:text-white">
                  VIEW ALLIANCE →
                </Link>
              </div>
            </div>
          </div>
          <button
            onClick={openAuthModal}
            className="btn-chamfer mt-3 w-full border border-[#E11D2E]/50 bg-[#E11D2E]/10 py-2.5 text-[11px] font-extrabold tracking-wider text-[#FF5A65] hover:bg-[#E11D2E]/20"
          >
            PLAYER PORTAL LOGIN
          </button>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-5 text-[11px] text-zinc-500 sm:flex-row lg:px-6">
          <div>© {new Date().getFullYear()} {SITE.name} ({SITE.shortTag}). All Rights Reserved.</div>
          <div className="flex items-center gap-4">
            <span className="font-semibold tracking-widest text-zinc-400">
              MANAGED BY <span className="text-[#FF3B47]">AUX</span> • TAMIL NADU ESPORTS
            </span>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center gap-1 rounded border border-white/10 px-2.5 py-1 font-bold text-zinc-300 hover:border-[#E11D2E]/60 hover:text-[#FF3B47]"
            >
              TOP <ArrowUp className="h-3 w-3" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
