import React, { useState } from 'react';
import { 
  X, 
  LogIn, 
  UserPlus, 
  ShieldCheck, 
  AlertCircle, 
  Sparkles, 
  Check, 
  Building2 
} from 'lucide-react';
import { User, UserRole } from '../types';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (user: User, token: string) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  onLoginSuccess,
}) => {
  const [mode, setMode] = useState<'LOGIN' | 'REGISTER'>('LOGIN');
  const [email, setEmail] = useState('revenue@revora.com');
  const [password, setPassword] = useState('Revora2026!');
  const [name, setName] = useState('Priya Sharma');
  const [role, setRole] = useState<UserRole>('revenue_manager');
  const [hotelName, setHotelName] = useState('Grand Revora Nashik Resort & Vineyard');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleQuickFill = (accEmail: string, accPass: string) => {
    setEmail(accEmail);
    setPassword(accPass);
    setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const endpoint = mode === 'LOGIN' ? '/api/auth/login' : '/api/auth/register';
      const payload =
        mode === 'LOGIN'
          ? { email, password }
          : { email, password, name, role, hotelName };

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Authentication failed');
      }

      onLoginSuccess(data.user, data.token);
      onClose();
    } catch (err: any) {
      setError(err.message || 'Unable to connect to authentication service');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setError(null);
    setLoading(true);

    try {
      const res = await fetch('/api/auth/google', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          googleToken: 'mock_google_oauth_token_' + Date.now(),
          email: 'google.executive@hospitality.com',
          name: 'Executive Director (Google SSO)',
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Google OAuth failed');
      }

      onLoginSuccess(data.user, data.token);
      onClose();
    } catch (err: any) {
      setError(err.message || 'Google OAuth authentication failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="glass-panel w-full max-w-md rounded-2xl p-6 md:p-8 relative border border-[#32D7FF]/30 shadow-2xl">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-[#869398] hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="text-center mb-6">
          <div className="inline-flex p-2.5 rounded-xl bg-gradient-to-br from-[#32D7FF]/20 to-[#8B7CFF]/20 border border-[#32D7FF]/40 mb-3 shadow-[0_0_15px_rgba(50,215,255,0.3)]">
            <ShieldCheck className="w-6 h-6 text-[#32D7FF]" />
          </div>
          <h2 className="text-xl font-bold text-white tracking-tight">
            {mode === 'LOGIN' ? 'Sign In to REVORA' : 'Register Hotel Property'}
          </h2>
          <p className="text-xs text-[#bbc9ce] mt-1">
            Enterprise multi-tenant revenue management portal
          </p>
        </div>

        {/* Quick Demo Credentials */}
        <div className="mb-5 p-3 rounded-xl bg-[#181b24] border border-[#3c494d]/40 text-xs">
          <div className="text-[10px] uppercase font-bold text-[#869398] mb-1.5 flex items-center justify-between">
            <span>Quick Login Profiles (Real Server Verified):</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => handleQuickFill('revenue@revora.com', 'Revora2026!')}
              className="px-2 py-1 rounded bg-[#32D7FF]/15 text-[#32D7FF] text-[10px] font-semibold hover:bg-[#32D7FF]/25 cursor-pointer"
            >
              Priya (Revenue Mgr)
            </button>
            <button
              type="button"
              onClick={() => handleQuickFill('owner@revora.com', 'Revora2026!')}
              className="px-2 py-1 rounded bg-[#8B7CFF]/15 text-[#8B7CFF] text-[10px] font-semibold hover:bg-[#8B7CFF]/25 cursor-pointer"
            >
              Rajesh (Owner)
            </button>
            <button
              type="button"
              onClick={() => handleQuickFill('demo@revora.com', 'demo123')}
              className="px-2 py-1 rounded bg-[#61fbd8]/15 text-[#61fbd8] text-[10px] font-semibold hover:bg-[#61fbd8]/25 cursor-pointer"
            >
              Guest (7D Demo)
            </button>
          </div>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-[#ffb4ab]/15 border border-[#ffb4ab]/30 rounded-xl text-xs text-[#ffb4ab] flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          {mode === 'REGISTER' && (
            <>
              <div>
                <label className="block text-[#bbc9ce] mb-1 font-medium">Full Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#181b24] border border-[#3c494d]/40 rounded-xl text-white focus:outline-none focus:border-[#32D7FF]"
                  required
                />
              </div>
              <div>
                <label className="block text-[#bbc9ce] mb-1 font-medium">Hotel Property Name</label>
                <input
                  type="text"
                  value={hotelName}
                  onChange={(e) => setHotelName(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#181b24] border border-[#3c494d]/40 rounded-xl text-white focus:outline-none focus:border-[#32D7FF]"
                  required
                />
              </div>
              <div>
                <label className="block text-[#bbc9ce] mb-1 font-medium">Role</label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value as any)}
                  className="w-full px-3.5 py-2.5 bg-[#181b24] border border-[#3c494d]/40 rounded-xl text-white focus:outline-none focus:border-[#32D7FF]"
                >
                  <option value="revenue_manager">Revenue Manager</option>
                  <option value="owner">Hotel Owner / Executive</option>
                  <option value="hotel_manager">General Manager</option>
                </select>
              </div>
            </>
          )}

          <div>
            <label className="block text-[#bbc9ce] mb-1 font-medium">Work Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-[#181b24] border border-[#3c494d]/40 rounded-xl text-white focus:outline-none focus:border-[#32D7FF]"
              required
            />
          </div>

          <div>
            <label className="block text-[#bbc9ce] mb-1 font-medium">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-[#181b24] border border-[#3c494d]/40 rounded-xl text-white focus:outline-none focus:border-[#32D7FF]"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full btn-primary py-3 rounded-xl text-xs font-bold shadow-[0_0_15px_rgba(50,215,255,0.4)] cursor-pointer disabled:opacity-50 mt-2"
          >
            {loading
              ? 'Authenticating...'
              : mode === 'LOGIN'
              ? 'Secure Sign In'
              : 'Create Hotel Account'}
          </button>
        </form>

        {/* Divider */}
        <div className="my-5 flex items-center justify-between text-[10px] text-[#869398] uppercase">
          <span className="w-1/3 h-[1px] bg-[#3c494d]/30" />
          <span>Or Single Sign-On</span>
          <span className="w-1/3 h-[1px] bg-[#3c494d]/30" />
        </div>

        {/* Google SSO Button */}
        <button
          type="button"
          onClick={handleGoogleSignIn}
          disabled={loading}
          className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#181b24] border border-[#3c494d]/50 hover:border-[#8B7CFF] text-xs font-semibold text-white transition-all cursor-pointer"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24">
            <path
              fill="#4285F4"
              d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
            />
            <path
              fill="#34A853"
              d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.33 24 12 24z"
            />
            <path
              fill="#FBBC05"
              d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 9.99 0 12s.45 3.82 1.25 5.42l4.03-3.15z"
            />
            <path
              fill="#EA4335"
              d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"
            />
          </svg>
          <span>Continue with Google Workspace</span>
        </button>

        {/* Toggle Mode Footer */}
        <div className="mt-5 text-center text-xs text-[#869398]">
          {mode === 'LOGIN' ? (
            <span>
              New property?{' '}
              <button
                type="button"
                onClick={() => {
                  setMode('REGISTER');
                  setError(null);
                }}
                className="text-[#32D7FF] font-semibold hover:underline cursor-pointer"
              >
                Register property
              </button>
            </span>
          ) : (
            <span>
              Already registered?{' '}
              <button
                type="button"
                onClick={() => {
                  setMode('LOGIN');
                  setError(null);
                }}
                className="text-[#32D7FF] font-semibold hover:underline cursor-pointer"
              >
                Sign in
              </button>
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
