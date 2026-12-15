import { Shield } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Admin() {
  const { openAuthModal } = useAuth();
  return (
    <div className="mx-auto max-w-md px-4 py-24 text-center">
      <div className="taz-card rounded-2xl p-8">
        <Shield className="mx-auto h-10 w-10 text-[#FF3B47]" />
        <h1 className="mt-4 text-xl font-black text-white">TAZ ADMIN CONSOLE</h1>
        <p className="mt-2 text-xs text-zinc-400">
          Connect the local backend (`/backend`) to enable live tournament, roster, and Razorpay partner order management.
        </p>
        <button onClick={openAuthModal} className="btn-chamfer mt-6 w-full bg-gradient-to-r from-[#FF3B47] to-[#B91C1C] py-2.5 text-xs font-extrabold tracking-wider text-white">
          SIGN IN
        </button>
      </div>
    </div>
  );
}
