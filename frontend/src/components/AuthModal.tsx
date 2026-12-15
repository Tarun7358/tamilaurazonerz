import { useState } from 'react';
import { X, Loader2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { API_URL } from '../lib/api';
import { SITE } from '../data/site';

export default function AuthModal() {
  const { authModalOpen, closeAuthModal, login, register } = useAuth();
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('');
  const [ign, setIgn] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  if (!authModalOpen) return null;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      if (mode === 'login') await login(email, password);
      else await register(name, ign, email, password);
    } catch (err: any) {
      setError(err.message || 'Backend not connected yet (UI preview mode).');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
      <div className="taz-card relative w-full max-w-md rounded-xl p-6 shadow-2xl">
        <button onClick={closeAuthModal} className="absolute right-4 top-4 rounded p-1.5 text-zinc-400 hover:bg-white/10 hover:text-white" aria-label="Close">
          <X className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-3">
          <img src={SITE.logo} alt="TAZ" className="h-11 w-auto" />
          <div>
            <h3 className="text-lg font-extrabold tracking-wide text-white">
              {mode === 'login' ? 'PLAYER PORTAL SIGN IN' : 'REGISTER ATHLETE'}
            </h3>
            <p className="text-xs text-zinc-400">Access TAZ tournaments, brackets & updates</p>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-1 rounded-lg bg-white/5 p-1">
          <button type="button" onClick={() => { setMode('login'); setError(''); }} className={`rounded-md py-2 text-xs font-extrabold tracking-wider ${mode === 'login' ? 'bg-[#E11D2E] text-white' : 'text-zinc-400 hover:text-white'}`}>SIGN IN</button>
          <button type="button" onClick={() => { setMode('register'); setError(''); }} className={`rounded-md py-2 text-xs font-extrabold tracking-wider ${mode === 'register' ? 'bg-[#E11D2E] text-white' : 'text-zinc-400 hover:text-white'}`}>REGISTER</button>
        </div>

        <form onSubmit={submit} className="mt-5 space-y-3.5">
          {mode === 'register' && (
            <div className="grid grid-cols-2 gap-3">
              <input required value={name} onChange={(e) => setName(e.target.value)} className="w-full rounded border border-white/15 bg-black/60 px-3 py-2 text-sm text-white outline-none focus:border-[#E11D2E]" placeholder="Full Name" />
              <input value={ign} onChange={(e) => setIgn(e.target.value)} className="w-full rounded border border-white/15 bg-black/60 px-3 py-2 text-sm text-white outline-none focus:border-[#E11D2E]" placeholder="Free Fire IGN" />
            </div>
          )}
          <input required type={mode === 'login' ? 'text' : 'email'} value={email} onChange={(e) => setEmail(e.target.value)} className="w-full rounded border border-white/15 bg-black/60 px-3 py-2 text-sm text-white outline-none focus:border-[#E11D2E]" placeholder="Email or IGN" />
          <input required type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full rounded border border-white/15 bg-black/60 px-3 py-2 text-sm text-white outline-none focus:border-[#E11D2E]" placeholder="Password" />
          {error && <div className="rounded border border-red-500/40 bg-red-500/10 px-3 py-2 text-xs text-red-300">{error}</div>}
          <button disabled={busy} type="submit" className="btn-chamfer flex w-full items-center justify-center gap-2 bg-gradient-to-r from-[#FF3B47] to-[#B91C1C] py-2.5 text-xs font-extrabold tracking-wider text-white">
            {busy && <Loader2 className="h-4 w-4 animate-spin" />}
            {mode === 'login' ? 'SIGN IN TO PORTAL' : 'CREATE ATHLETE ACCOUNT'}
          </button>
        </form>

        <div className="my-4 flex items-center gap-3 text-[10px] font-bold text-zinc-500">
          <div className="h-px flex-1 bg-white/10" /> OR <div className="h-px flex-1 bg-white/10" />
        </div>
        <a href={`${API_URL}/api/auth/google`} className="flex w-full items-center justify-center gap-2 rounded border border-white/15 bg-white/5 py-2.5 text-xs font-bold text-white hover:border-[#E11D2E]/60">
          Continue with Google
        </a>
      </div>
    </div>
  );
}
