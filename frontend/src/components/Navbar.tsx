import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Menu, X, LogOut, Shield } from 'lucide-react';
import { SITE } from '../data/site';
import { useAuth } from '../context/AuthContext';

const NAV_LINKS = [
  { to: '/', label: 'HOME' },
  { to: '/tournaments', label: 'TOURNAMENTS' },
  { to: '/partners', label: 'PARTNERS' },
  { to: '/partner-with-us', label: 'PARTNER WITH US' },
  { to: '/media', label: 'MEDIA' },
  { to: '/news', label: 'NEWS' },
  { to: '/about', label: 'ABOUT' },
  { to: '/community', label: 'COMMUNITY' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, openAuthModal, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#060304]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 lg:px-6">
        <Link to="/" className="flex items-center gap-2.5 shrink-0">
          <img
            src={SITE.logo}
            alt="TAZ"
            className="h-10 w-auto drop-shadow-[0_0_14px_rgba(225,29,46,0.55)]"
          />
          <div className="leading-tight">
            <div className="text-sm font-extrabold tracking-wider text-white">
              TAMIL AURA <span className="text-[#FF3B47]">ZONERZ</span>
            </div>
            <div className="text-[10px] font-semibold tracking-[0.22em] text-zinc-400">
              {SITE.shortTag} • {SITE.founded}
            </div>
          </div>
        </Link>

        <nav className="hidden xl:flex items-center gap-5">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `relative py-1 text-[11px] font-bold tracking-wider transition-colors ${
                  isActive ? 'text-[#FF3B47]' : 'text-zinc-300 hover:text-white'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#E11D2E] shadow-[0_0_8px_#E11D2E]" />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="hidden xl:flex items-center gap-2.5 shrink-0">
          {user ? (
            <>
              {user.role === 'admin' && (
                <Link
                  to="/admin"
                  className="inline-flex items-center gap-1.5 rounded border border-[#E11D2E]/50 bg-[#E11D2E]/15 px-3 py-1.5 text-[11px] font-bold tracking-wider text-[#FF5A65]"
                >
                  <Shield className="h-3.5 w-3.5" />
                  ADMIN
                </Link>
              )}
              <div className="flex items-center gap-2 rounded border border-white/10 bg-white/5 px-3 py-1.5 text-[11px] font-semibold text-white">
                <span>{user.ign || user.name}</span>
                <button onClick={logout} title="Sign out" className="text-zinc-400 hover:text-red-400">
                  <LogOut className="h-3.5 w-3.5" />
                </button>
              </div>
            </>
          ) : (
            <button
              onClick={openAuthModal}
              className="rounded border border-white/15 px-3.5 py-2 text-[11px] font-bold tracking-wider text-zinc-200 transition hover:border-[#E11D2E]/70 hover:text-[#FF3B47]"
            >
              LOGIN
            </button>
          )}
          <button
            onClick={() => navigate('/tournaments')}
            className="btn-chamfer bg-gradient-to-r from-[#FF3B47] to-[#B91C1C] px-4 py-2 text-[11px] font-extrabold tracking-wider text-white transition hover:brightness-110"
          >
            JOIN TOURNAMENT
          </button>
        </div>

        <button
          className="xl:hidden rounded border border-white/15 p-2 text-zinc-200"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle Menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="xl:hidden border-t border-white/10 bg-[#0c0507] px-4 pb-5 pt-3">
          <div className="grid grid-cols-2 gap-2">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `rounded px-3 py-2 text-xs font-bold tracking-wider ${
                    isActive ? 'bg-[#E11D2E]/20 text-[#FF3B47]' : 'text-zinc-300 hover:bg-white/5'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>
          <div className="mt-4 flex flex-col gap-2">
            <button
              onClick={() => { setMobileOpen(false); openAuthModal(); }}
              className="rounded border border-white/15 px-4 py-2 text-xs font-bold text-zinc-200"
            >
              PLAYER PORTAL LOGIN
            </button>
            <Link
              to="/tournaments"
              onClick={() => setMobileOpen(false)}
              className="btn-chamfer bg-gradient-to-r from-[#FF3B47] to-[#B91C1C] px-4 py-2.5 text-center text-xs font-extrabold tracking-wider text-white"
            >
              JOIN TOURNAMENT
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
