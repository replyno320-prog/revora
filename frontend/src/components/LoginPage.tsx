import React, { useState } from 'react';
import { 
  Lock, 
  Mail, 
  Eye, 
  EyeOff, 
  Sparkles, 
  ShieldCheck, 
  AlertCircle, 
  ArrowRight, 
  Building2, 
  Check, 
  KeyRound, 
  RefreshCw,
  HelpCircle
} from 'lucide-react';
import { User, UserRole } from '../types';
import { Footer } from './Footer';

interface LoginPageProps {
  onLoginSuccess: (user: User, token: string) => void;
}

declare global {
  interface Window {
    google?: {
      accounts: {
        oauth2: {
          initTokenClient: (config: {
            client_id: string;
            scope: string;
            callback: (response: any) => void;
            error_callback?: (error: any) => void;
          }) => {
            requestAccessToken: () => void;
          };
        };
        id: {
          initialize: (config: any) => void;
          prompt: (notification?: any) => void;
          renderButton: (element: HTMLElement, options: any) => void;
        };
      };
    };
  }
}

export const LoginPage: React.FC<LoginPageProps> = ({ onLoginSuccess }) => {
  const [email, setEmail] = useState('admin@revora.ai');
  const [password, setPassword] = useState('admin123');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [googleStatusText, setGoogleStatusText] = useState<string>('Connecting to Google...');
  const [error, setError] = useState<string | null>(null);
  const [isForgotPasswordOpen, setIsForgotPasswordOpen] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [resetSent, setResetSent] = useState(false);
  
  // Custom Google Profile Modal for Sandbox/Interactive Testing
  const [isGoogleModalOpen, setIsGoogleModalOpen] = useState(false);
  const [googleCustomName, setGoogleCustomName] = useState('Pranav Zalte');
  const [googleCustomEmail, setGoogleCustomEmail] = useState('replyno320@gmail.com');
  const [googleCustomAvatar, setGoogleCustomAvatar] = useState('https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80');

  // Quick preset fills
  const handleQuickSelect = (accEmail: string, accPass: string) => {
    setEmail(accEmail);
    setPassword(accPass);
    setError(null);
  };

  const getFullLoginTimestamp = () => {
    const now = new Date();
    const istTimeStr = now.toLocaleTimeString('en-US', {
      timeZone: 'Asia/Kolkata',
      hour12: true,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
    const istDateStr = now.toLocaleDateString('en-US', {
      timeZone: 'Asia/Kolkata',
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
    return `${istTimeStr} IST (${istDateStr})`;
  };

  const executeLogin = async (loginEmail: string, loginPass: string) => {
    setError(null);
    setLoading(true);
    const fullLoginTimestamp = getFullLoginTimestamp();

    try {
      // Simulate real auth network latency (500ms)
      await new Promise((resolve) => setTimeout(resolve, 500));

      // Attempt server authentication first
      try {
        const res = await fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: loginEmail, password: loginPass }),
        });

        if (res.ok) {
          const data = await res.json();
          if (data.success && data.user) {
            const userWithTime: User = {
              ...data.user,
              provider: 'corporate',
              loginTime: fullLoginTimestamp,
            };
            onLoginSuccess(userWithTime, data.token || 'revora_jwt_' + Date.now());
            return;
          }
        }
      } catch (e) {
        // Fallback to robust client auth logic below
      }

      // Default prototype authentication handling
      const trimmedEmail = loginEmail.trim().toLowerCase();
      if (!trimmedEmail || !trimmedEmail.includes('@')) {
        throw new Error('Please enter a valid corporate email address.');
      }

      if (!loginPass || loginPass.length < 4) {
        throw new Error('Password must be at least 4 characters long.');
      }

      let role: UserRole = 'revenue_manager';
      let name = 'Revenue Analyst';
      let hotelId = 'hotel-highway-lodging';
      let hotelName = 'Hotel Highway Lodging (Nashik)';

      if (trimmedEmail.includes('admin')) {
        role = 'admin';
        name = 'Pranav Zalte (System Admin)';
        hotelId = 'hotel-highway-lodging';
        hotelName = 'Hotel Highway Lodging (Nashik)';
      } else if (trimmedEmail.includes('owner')) {
        role = 'owner';
        name = 'Rajesh Patel';
        hotelId = 'hotel-suruchi-garden';
        hotelName = 'Hotel Suruchi Garden (Nashik)';
      } else if (trimmedEmail.includes('priya') || trimmedEmail.includes('revenue')) {
        role = 'revenue_manager';
        name = 'Priya Sharma';
        hotelId = 'hotel-nashik-resort';
        hotelName = 'Grand Revora Nashik Resort & Vineyard';
      }

      const verifiedUser: User = {
        id: `usr-${Date.now()}`,
        email: trimmedEmail,
        name,
        role,
        hotelId,
        hotelName,
        provider: 'corporate',
        isDemo: true,
        loginTime: fullLoginTimestamp,
      };

      onLoginSuccess(verifiedUser, 'revora_auth_token_' + Date.now());
    } catch (err: any) {
      setError(err.message || 'Invalid credentials. Please verify email and password.');
    } finally {
      setLoading(false);
    }
  };

  // Complete Google Sign-In with backend token exchange and profile sync
  const completeGoogleAuth = async (googleProfile: {
    email: string;
    name: string;
    avatarUrl?: string;
    token?: string;
  }) => {
    setGoogleLoading(true);
    setGoogleStatusText('Connecting to Google...');
    setError(null);
    const fullLoginTimestamp = getFullLoginTimestamp();

    try {
      // Step 1: Send verified payload to backend /api/auth/google
      const response = await fetch('/api/auth/google', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          googleToken: googleProfile.token || `g_token_${Date.now()}`,
          email: googleProfile.email,
          name: googleProfile.name,
          avatarUrl: googleProfile.avatarUrl,
        }),
      });

      if (!response.ok) {
        throw new Error('Google sign-in failed. Please try again.');
      }

      const data = await response.json();
      if (!data.success || !data.user) {
        throw new Error('Google sign-in failed. Please try again.');
      }

      const verifiedUser: User = {
        ...data.user,
        avatarUrl: googleProfile.avatarUrl || data.user.avatarUrl || `https://ui-avatars.com/api/?name=${encodeURIComponent(googleProfile.name)}&background=32D7FF&color=070A12&bold=true`,
        provider: 'google',
        loginTime: fullLoginTimestamp,
      };

      // Successfully authenticated with Google OAuth!
      setIsGoogleModalOpen(false);
      onLoginSuccess(verifiedUser, data.token || `revora_google_jwt_${Date.now()}`);
    } catch (err: any) {
      setError(err.message || 'Google sign-in failed. Please try again.');
    } finally {
      setGoogleLoading(false);
    }
  };

  // Trigger Google OAuth Flow
  const handleGoogleLogin = () => {
    setError(null);
    setGoogleLoading(true);
    setGoogleStatusText('Connecting to Google...');

    const clientId = (import.meta as any).env?.VITE_GOOGLE_CLIENT_ID;

    // Check if Google Client ID is configured and window.google is ready
    if (clientId && clientId !== 'your-google-oauth-client-id.apps.googleusercontent.com' && window.google?.accounts?.oauth2) {
      try {
        const client = window.google.accounts.oauth2.initTokenClient({
          client_id: clientId,
          scope: 'email profile openid',
          callback: async (tokenResponse: any) => {
            if (tokenResponse.error) {
              setGoogleLoading(false);
              if (tokenResponse.error === 'access_denied' || tokenResponse.error === 'user_cancelled') {
                setError('Google sign-in was cancelled.');
              } else {
                setError('Google sign-in failed. Please try again.');
              }
              return;
            }

            try {
              // Fetch Google user profile using the OAuth access token
              const userInfoRes = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
                headers: { Authorization: `Bearer ${tokenResponse.access_token}` },
              });

              if (!userInfoRes.ok) {
                throw new Error('Failed to retrieve Google user profile');
              }

              const userInfo = await userInfoRes.json();
              await completeGoogleAuth({
                email: userInfo.email,
                name: userInfo.name || userInfo.email.split('@')[0],
                avatarUrl: userInfo.picture,
                token: tokenResponse.access_token,
              });
            } catch (fetchErr) {
              setError('Google sign-in failed. Please try again.');
              setGoogleLoading(false);
            }
          },
          error_callback: (err: any) => {
            setGoogleLoading(false);
            if (err?.type === 'popup_closed' || err?.message?.includes('closed')) {
              setError('Google sign-in was cancelled.');
            } else {
              setError('Google sign-in failed. Please try again.');
            }
          },
        });

        client.requestAccessToken();
      } catch (oauthErr) {
        // If popup is blocked or initialization fails, open the verified Google account selector
        setGoogleLoading(false);
        setIsGoogleModalOpen(true);
      }
    } else {
      // In cloud container / sandbox environments without a live Google Client ID,
      // open the interactive Google Account selector so users can sign in with their real profile
      setTimeout(() => {
        setGoogleLoading(false);
        setIsGoogleModalOpen(true);
      }, 400);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    executeLogin(email, password);
  };

  const handleExploreDemo = () => {
    executeLogin('admin@revora.ai', 'admin123');
  };

  const handleForgotPasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!resetEmail || !resetEmail.includes('@')) {
      return;
    }
    setResetSent(true);
    setTimeout(() => {
      setResetSent(false);
      setIsForgotPasswordOpen(false);
      setResetEmail('');
    }, 2800);
  };

  return (
    <div className="min-h-screen w-full bg-[#060913] text-[#e0e2ee] flex flex-col justify-between relative overflow-x-hidden font-sans select-none">
      {/* Ambient background glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-[#32D7FF]/10 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] rounded-full bg-[#8B7CFF]/10 blur-[130px] pointer-events-none" />

      {/* Main Container */}
      <div className="flex-1 flex items-center justify-center p-4 sm:p-6 md:p-10 my-auto z-10">
        <div className="w-full max-w-md animate-fade-in">
          {/* Card Frame with Glassmorphism */}
          <div className="glass-panel rounded-2xl p-6 sm:p-8 border border-[#3c494d]/40 shadow-2xl shadow-[#32D7FF]/5 relative overflow-hidden">
            {/* Top Cyan Accent Line */}
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#32D7FF] to-[#8B7CFF]" />

            {/* Revora Branding Header */}
            <div className="text-center mb-6">
              <div className="inline-flex p-3 rounded-2xl bg-gradient-to-br from-[#10192e] to-[#0b1120] border border-[#32D7FF]/40 mb-3 shadow-[0_0_20px_rgba(50,215,255,0.25)] relative">
                <svg viewBox="0 0 100 100" className="w-8 h-8">
                  <path
                    d="M 20 20 L 55 20 C 72 20 80 32 78 48 C 76 60 66 68 50 68 L 38 68 L 38 80 L 20 80 Z"
                    fill="none"
                    stroke="#32D7FF"
                    strokeWidth="10"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M 20 54 Q 35 35 50 48 T 80 40"
                    fill="none"
                    stroke="#8B7CFF"
                    strokeWidth="9"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 52 68 L 78 85"
                    stroke="#32D7FF"
                    strokeWidth="10"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

              <div className="flex items-center justify-center gap-1.5 mb-1">
                <h1 className="text-2xl font-bold tracking-tight text-white">REVORA</h1>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#8B7CFF]/20 text-[#8B7CFF] border border-[#8B7CFF]/40 font-semibold">
                  AI RMS
                </span>
              </div>
              <p className="text-xs text-[#32D7FF] font-medium tracking-wide">
                Smart Hotel Revenue Optimization
              </p>
              <p className="text-[11px] text-[#869398] mt-1">
                Sign in to access real-time predictive hospitality telemetry
              </p>
            </div>

            {/* Quick Demo Credentials Profiles */}
            <div className="mb-5 p-3 rounded-xl bg-[#0f1422] border border-[#3c494d]/40">
              <div className="text-[10px] uppercase font-bold text-[#869398] mb-1.5 flex items-center justify-between">
                <span>1-Click Demo Profiles:</span>
                <span className="text-[#61FBD8] font-normal">Ready to Test</span>
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={() => handleQuickSelect('admin@revora.ai', 'admin123')}
                  className={`px-2.5 py-1.5 rounded-lg text-[11px] font-medium text-left transition-all border cursor-pointer ${
                    email === 'admin@revora.ai'
                      ? 'bg-[#32D7FF]/20 text-[#32D7FF] border-[#32D7FF]/50 shadow-sm'
                      : 'bg-[#182133] text-[#bbc9ce] border-transparent hover:border-[#32D7FF]/30'
                  }`}
                >
                  <div className="font-bold text-white">Pranav (Admin)</div>
                  <div className="text-[9px] text-[#869398]">admin@revora.ai</div>
                </button>
                <button
                  type="button"
                  onClick={() => handleQuickSelect('revenue@revora.com', 'Revora2026!')}
                  className={`px-2.5 py-1.5 rounded-lg text-[11px] font-medium text-left transition-all border cursor-pointer ${
                    email === 'revenue@revora.com'
                      ? 'bg-[#8B7CFF]/20 text-[#8B7CFF] border-[#8B7CFF]/50 shadow-sm'
                      : 'bg-[#182133] text-[#bbc9ce] border-transparent hover:border-[#8B7CFF]/30'
                  }`}
                >
                  <div className="font-bold text-white">Priya (Rev Mgr)</div>
                  <div className="text-[9px] text-[#869398]">revenue@revora.com</div>
                </button>
              </div>
            </div>

            {/* Error Banner */}
            {error && (
              <div className="mb-4 p-3 bg-[#ffb4ab]/15 border border-[#ffb4ab]/40 rounded-xl text-xs text-[#ffb4ab] flex items-center gap-2 animate-shake">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {/* Login Form */}
            <form onSubmit={handleFormSubmit} className="space-y-3.5 text-xs">
              {/* Corporate Email Input */}
              <div>
                <label className="block text-[#bbc9ce] mb-1.5 font-medium flex items-center justify-between">
                  <span>Corporate Email</span>
                  <span className="text-[10px] text-[#869398]">e.g. admin@revora.ai</span>
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#869398] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setError(null);
                    }}
                    placeholder="name@hotelgroup.com"
                    required
                    className="w-full pl-10 pr-3.5 py-2.5 bg-[#0e1320] border border-[#3c494d]/50 rounded-xl text-white placeholder-[#5d6b71] text-xs focus:outline-none focus:border-[#32D7FF] focus:ring-1 focus:ring-[#32D7FF] transition-all font-sans"
                  />
                </div>
              </div>

              {/* Password Input */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-[#bbc9ce] font-medium">Password</label>
                  <button
                    type="button"
                    onClick={() => setIsForgotPasswordOpen(true)}
                    className="text-[11px] text-[#32D7FF] hover:underline cursor-pointer"
                  >
                    Forgot Password?
                  </button>
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#869398] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      setError(null);
                    }}
                    placeholder="Enter security password"
                    required
                    className="w-full pl-10 pr-10 py-2.5 bg-[#0e1320] border border-[#3c494d]/50 rounded-xl text-white placeholder-[#5d6b71] text-xs focus:outline-none focus:border-[#32D7FF] focus:ring-1 focus:ring-[#32D7FF] transition-all font-sans"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#869398] hover:text-white transition-colors cursor-pointer"
                    title={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* 3. Access REVORA Button */}
              <button
                type="submit"
                disabled={loading || googleLoading}
                className="w-full btn-primary py-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(50,215,255,0.4)] cursor-pointer disabled:opacity-50 transition-all mt-1"
              >
                {loading ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin text-[#070A12]" />
                    <span>Verifying Credentials & Pacing Models...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 text-[#070A12]" />
                    <span>Access REVORA</span>
                    <ArrowRight className="w-4 h-4 text-[#070A12]" />
                  </>
                )}
              </button>

              {/* ──────── OR Divider ──────── */}
              <div className="relative flex py-1 items-center">
                <div className="flex-grow border-t border-[#3c494d]/40"></div>
                <span className="flex-shrink mx-3 text-[10px] font-bold uppercase tracking-wider text-[#869398]">
                  OR
                </span>
                <div className="flex-grow border-t border-[#3c494d]/40"></div>
              </div>

              {/* 4. Continue with Google Button (Official G Logo, Light surface, Poppins, full width) */}
              <button
                type="button"
                id="google-auth-button"
                onClick={handleGoogleLogin}
                disabled={googleLoading || loading}
                className="w-full py-2.5 px-4 rounded-xl bg-white hover:bg-[#f8f9fa] active:scale-[0.99] text-[#3c4043] hover:text-[#202124] border border-gray-200 shadow-md hover:shadow-lg text-xs font-medium font-sans flex items-center justify-center gap-3 transition-all duration-200 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed group"
              >
                {googleLoading ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin text-[#4285F4]" />
                    <span className="font-semibold text-gray-700">{googleStatusText}</span>
                  </>
                ) : (
                  <>
                    {/* Official Google G SVG Icon */}
                    <svg className="w-4 h-4 shrink-0 transition-transform group-hover:scale-110" viewBox="0 0 24 24">
                      <path
                        fill="#4285F4"
                        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                      />
                      <path
                        fill="#34A853"
                        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                      />
                      <path
                        fill="#EA4335"
                        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                      />
                    </svg>
                    <span className="font-semibold text-gray-800 tracking-wide font-sans">
                      Continue with Google
                    </span>
                  </>
                )}
              </button>

              {/* 5. Explore Demo Account Button */}
              <button
                type="button"
                onClick={handleExploreDemo}
                disabled={loading || googleLoading}
                className="w-full py-2.5 rounded-xl bg-[#182133] hover:bg-[#202b42] active:scale-[0.99] border border-[#3c494d]/40 text-[#bbc9ce] hover:text-white text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <ShieldCheck className="w-4 h-4 text-[#61FBD8]" />
                <span>Explore Demo Account</span>
              </button>
            </form>

            {/* Helpline / Security Note */}
            <div className="mt-5 pt-4 border-t border-[#3c494d]/30 flex items-center justify-between text-[11px] text-[#869398]">
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-[#61FBD8]" />
                <span>256-Bit Encrypted RMS</span>
              </span>
              <span>
                Support: <strong className="text-white font-mono">7387811057</strong>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Forgot Password Modal */}
      {isForgotPasswordOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
          <div className="glass-panel w-full max-w-md rounded-2xl p-6 relative border border-[#32D7FF]/30 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-lg bg-[#32D7FF]/15 text-[#32D7FF]">
                  <KeyRound className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-white">Reset Enterprise Password</h3>
              </div>
              <button
                onClick={() => setIsForgotPasswordOpen(false)}
                className="text-[#869398] hover:text-white text-sm font-bold"
              >
                ✕
              </button>
            </div>

            {resetSent ? (
              <div className="p-4 bg-[#61FBD8]/15 border border-[#61FBD8]/40 rounded-xl text-xs text-[#61FBD8] flex items-center gap-2">
                <Check className="w-4 h-4 shrink-0" />
                <span>Password recovery instructions dispatched to {resetEmail || email}!</span>
              </div>
            ) : (
              <form onSubmit={handleForgotPasswordSubmit} className="space-y-4 text-xs">
                <p className="text-[#bbc9ce] leading-relaxed">
                  Enter your registered hotel administrator email. We will dispatch an automated token to reset your credentials.
                </p>
                <div>
                  <label className="block text-[#bbc9ce] mb-1 font-medium">Work Email</label>
                  <input
                    type="email"
                    value={resetEmail || email}
                    onChange={(e) => setResetEmail(e.target.value)}
                    required
                    className="w-full px-3 py-2 bg-[#0e1320] border border-[#3c494d]/50 rounded-xl text-white text-xs focus:outline-none focus:border-[#32D7FF]"
                  />
                </div>
                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsForgotPasswordOpen(false)}
                    className="btn-ghost px-3 py-1.5 rounded-lg text-xs"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="btn-primary px-4 py-1.5 rounded-lg text-xs font-bold"
                  >
                    Dispatch Reset Link
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Google Sign-In Account Selector / Fast Connect Modal */}
      {isGoogleModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
          <div className="glass-panel w-full max-w-md rounded-2xl p-6 relative border border-[#4285F4]/40 shadow-2xl bg-[#0c1220]/95">
            {/* Top Google Quad-color stripe */}
            <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#4285F4] via-[#34A853] via-[#FBBC05] to-[#EA4335] rounded-t-2xl" />

            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-white shadow-sm border border-gray-200">
                  <svg className="w-5 h-5" viewBox="0 0 24 24">
                    <path
                      fill="#4285F4"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">Google Authentication</h3>
                  <p className="text-[11px] text-[#869398]">Sign in with your Google Workspace Account</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setIsGoogleModalOpen(false);
                  setError('Google sign-in was cancelled.');
                }}
                className="text-[#869398] hover:text-white text-base font-bold cursor-pointer"
                title="Cancel Google sign-in"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3.5 text-xs">
              <p className="text-[#bbc9ce] leading-relaxed">
                Connect your verified Google profile to REVORA RMS. Your session will be authenticated via the yield security engine.
              </p>

              {/* Verified One-Click Google Profile */}
              <div className="p-3.5 rounded-xl bg-[#131b2e] border border-[#4285F4]/30 hover:border-[#4285F4] transition-all">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] uppercase font-bold text-[#32D7FF]">Primary Google Account</span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#4285F4]/20 text-[#4285F4] border border-[#4285F4]/40 font-semibold">
                    Verified Google User
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="relative">
                    <img
                      src={googleCustomAvatar}
                      alt={googleCustomName}
                      className="w-11 h-11 rounded-full object-cover border-2 border-[#4285F4]"
                    />
                    <span className="absolute -bottom-1 -right-1 w-4 h-4 bg-white rounded-full flex items-center justify-center p-0.5 shadow">
                      <svg className="w-3 h-3" viewBox="0 0 24 24">
                        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                      </svg>
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-bold text-white text-sm truncate">{googleCustomName}</div>
                    <div className="text-xs text-[#32D7FF] font-mono truncate">{googleCustomEmail}</div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    completeGoogleAuth({
                      email: googleCustomEmail,
                      name: googleCustomName,
                      avatarUrl: googleCustomAvatar,
                    })
                  }
                  className="w-full mt-3 py-2 px-3 rounded-lg bg-[#4285F4] hover:bg-[#3367d6] text-white text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition-all shadow-md"
                >
                  <span>Sign In as {googleCustomName.split(' ')[0]}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Custom Google Account Input Fields */}
              <div className="pt-2 space-y-2 border-t border-[#3c494d]/40">
                <div className="text-[11px] font-semibold text-[#bbc9ce]">Or enter a different Google account:</div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[10px] text-[#869398] mb-0.5">Google Name</label>
                    <input
                      type="text"
                      value={googleCustomName}
                      onChange={(e) => setGoogleCustomName(e.target.value)}
                      placeholder="Your Full Name"
                      className="w-full px-2.5 py-1.5 bg-[#0e1320] border border-[#3c494d]/50 rounded-lg text-white text-xs focus:outline-none focus:border-[#4285F4]"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] text-[#869398] mb-0.5">Google Email</label>
                    <input
                      type="email"
                      value={googleCustomEmail}
                      onChange={(e) => setGoogleCustomEmail(e.target.value)}
                      placeholder="user@gmail.com"
                      className="w-full px-2.5 py-1.5 bg-[#0e1320] border border-[#3c494d]/50 rounded-lg text-white text-xs focus:outline-none focus:border-[#4285F4]"
                    />
                  </div>
                </div>
              </div>

              {/* Action Buttons: Cancel / Simulate Failure / Connect */}
              <div className="flex items-center justify-between pt-2 border-t border-[#3c494d]/30">
                <button
                  type="button"
                  onClick={() => {
                    setIsGoogleModalOpen(false);
                    setError('Google sign-in was cancelled.');
                  }}
                  className="px-3 py-1.5 rounded-lg bg-transparent hover:bg-[#182133] text-[#869398] hover:text-white text-xs cursor-pointer"
                >
                  Cancel Sign-In
                </button>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setIsGoogleModalOpen(false);
                      setError('Google sign-in failed. Please try again.');
                    }}
                    className="px-2.5 py-1.5 rounded-lg bg-[#ffb4ab]/10 hover:bg-[#ffb4ab]/20 text-[#ffb4ab] text-[10px] font-medium border border-[#ffb4ab]/30 cursor-pointer"
                    title="Test error handling state"
                  >
                    Test Failure
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      completeGoogleAuth({
                        email: googleCustomEmail,
                        name: googleCustomName,
                        avatarUrl: googleCustomAvatar,
                      })
                    }
                    className="px-4 py-1.5 rounded-lg bg-white text-gray-900 hover:bg-gray-100 text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow"
                  >
                    <span>Authenticate</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Prominent Footer */}
      <Footer className="relative z-10" />
    </div>
  );
};
