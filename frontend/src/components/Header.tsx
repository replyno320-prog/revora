import React, { useState, useEffect } from 'react';
import { 
  Building2, 
  Sparkles, 
  FileText, 
  LogOut, 
  LogIn, 
  Bell, 
  ChevronDown,
  Clock,
  Phone,
  Search,
  Check
} from 'lucide-react';
import { User, HotelProperty } from '../types';

interface HeaderProps {
  user: User | null;
  hotels: HotelProperty[];
  activeHotel: HotelProperty;
  onSelectHotel: (hotel: HotelProperty) => void;
  currency: 'INR' | 'USD';
  onToggleCurrency: () => void;
  activeTab: string;
  onNavigate: (tab: string) => void;
  onOpenAuth: () => void;
  onLogout: () => void;
  hasParityAlert?: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  user,
  hotels,
  activeHotel,
  onSelectHotel,
  currency,
  onToggleCurrency,
  activeTab,
  onNavigate,
  onOpenAuth,
  onLogout,
  hasParityAlert = true,
}) => {
  const [istTime, setIstTime] = useState<string>('');
  const [istDate, setIstDate] = useState<string>('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Live IST Clock updating every 1 second
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const timeString = now.toLocaleTimeString('en-US', {
        timeZone: 'Asia/Kolkata',
        hour12: true,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      });
      const dateString = now.toLocaleDateString('en-US', {
        timeZone: 'Asia/Kolkata',
        weekday: 'short',
        month: 'short',
        day: 'numeric',
      });
      setIstTime(timeString);
      setIstDate(dateString);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const searchResults = (hotels || []).filter((h) =>
    (h?.name || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
    (h?.location || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
    (h?.type || '').toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <header className="fixed top-0 w-full z-50 bg-[#0c101d]/90 backdrop-blur-xl border-b border-[#3c494d]/30 shadow-2xl shadow-[#32D7FF]/5 h-16 flex items-center justify-between px-3 md:px-6 font-sans select-none">
      {/* Brand & Logo with Seamless Dashboard Navigation */}
      <div className="flex items-center gap-2 sm:gap-4 md:gap-6">
        <button
          onClick={() => onNavigate('dashboard')}
          className="flex items-center gap-2.5 group cursor-pointer text-left focus:outline-none"
          title="Return to Executive Dashboard"
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#10192e] to-[#0b1120] border border-[#32D7FF]/40 flex items-center justify-center p-1.5 shadow-[0_0_15px_rgba(50,215,255,0.25)] group-hover:scale-105 group-hover:border-[#32D7FF] transition-all">
            <svg viewBox="0 0 100 100" className="w-full h-full">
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
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-bold tracking-tight text-xl text-white group-hover:text-[#32D7FF] transition-colors font-sans">
                REVORA
              </span>
              <span className="hidden sm:inline-block text-[9px] font-mono tracking-wider px-1.5 py-0.5 rounded bg-[#8B7CFF]/20 text-[#8B7CFF] border border-[#8B7CFF]/30 font-semibold">
                AI RMS
              </span>
            </div>
            <p className="hidden lg:block text-[10px] text-[#869398] tracking-wide -mt-0.5">
              Smart Hotel Revenue Optimization
            </p>
          </div>
        </button>

        {/* Hotel Selector Dropdown */}
        <div className="hidden md:flex items-center">
          <div className="relative group">
            <div className="flex items-center gap-2 bg-[#121826] border border-[#3c494d]/40 rounded-xl px-3 py-1.5 text-xs text-[#e0e2ee] hover:border-[#32D7FF]/50 cursor-pointer transition-all shadow-sm">
              <Building2 className="w-3.5 h-3.5 text-[#32D7FF]" />
              <span className="font-semibold max-w-[180px] truncate">{activeHotel?.name || 'Select Hotel'}</span>
              <ChevronDown className="w-3 h-3 text-[#869398] group-hover:text-[#32D7FF] transition-colors" />
            </div>

            {/* Dropdown Menu */}
            <div className="absolute left-0 mt-1.5 w-80 bg-[#0f1422] border border-[#3c494d]/60 rounded-2xl shadow-2xl p-2 hidden group-hover:block z-50 animate-fade-in backdrop-blur-xl">
              <div className="flex items-center justify-between text-[10px] uppercase font-bold text-[#869398] px-2 py-1.5 border-b border-[#3c494d]/30 mb-1">
                <span>Nashik Hotel Portfolio</span>
                <span className="text-[#32D7FF]">{(hotels || []).length} Properties</span>
              </div>
              <div className="max-h-64 overflow-y-auto space-y-1">
                {(hotels || []).map((h) => (
                  <button
                    key={h.id}
                    onClick={() => onSelectHotel(h)}
                    className={`w-full text-left px-3 py-2 rounded-xl text-xs flex items-center justify-between transition-all cursor-pointer ${
                      h.id === activeHotel?.id
                        ? 'bg-[#32D7FF]/15 text-[#32D7FF] border border-[#32D7FF]/30 font-semibold'
                        : 'text-[#e0e2ee] hover:bg-[#192236]'
                    }`}
                  >
                    <div className="truncate pr-2">
                      <div className="font-bold truncate text-white">{h?.name}</div>
                      <div className="text-[10px] text-[#869398] truncate">{h?.type} • {h?.totalRooms} Keys</div>
                    </div>
                    {h.id === activeHotel?.id && <Check className="w-3.5 h-3.5 text-[#32D7FF] shrink-0" />}
                  </button>
                ))}
              </div>
              <div className="pt-2 border-t border-[#3c494d]/30 mt-1">
                <button
                  onClick={() => onNavigate('hotels')}
                  className="w-full text-center py-1.5 text-[11px] font-bold text-[#32D7FF] hover:underline"
                >
                  View All Portfolio Properties &rarr;
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Center / Right Section */}
      <div className="flex items-center gap-2 md:gap-3">
        {/* Dynamic IST Live Clock (Updates Every Second) */}
        <div className="hidden sm:flex items-center gap-2 px-3 py-1 rounded-xl bg-[#121826] border border-[#3c494d]/40 text-xs shadow-sm">
          <Clock className="w-3.5 h-3.5 text-[#32D7FF] animate-pulse" />
          <div className="flex items-center gap-1.5">
            <span className="font-mono font-bold text-white tracking-wide">{istTime || '10:45:00 PM'}</span>
            <span className="text-[10px] font-mono uppercase px-1 py-0.2 rounded bg-[#32D7FF]/15 text-[#32D7FF] font-semibold">
              IST
            </span>
          </div>
          <span className="hidden xl:inline text-[11px] text-[#869398] font-mono border-l border-[#3c494d]/40 pl-2">
            {istDate}
          </span>
        </div>

        {/* Currency Display (INR Only) */}
        <div
          title="Platform Currency: Indian Rupees (₹)"
          className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-[#121826] border border-[#3c494d]/40 text-xs font-semibold text-[#e0e2ee] shadow-sm"
        >
          <span className="text-[#32D7FF] font-bold">₹ INR</span>
        </div>

        {/* Helpline Shortcut Button */}
        <button
          onClick={() => onNavigate('helpline')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
            activeTab === 'helpline'
              ? 'bg-[#32D7FF]/20 text-[#32D7FF] border border-[#32D7FF]/50 shadow-[0_0_12px_rgba(50,215,255,0.25)]'
              : 'bg-[#121826] text-[#bbc9ce] border border-[#3c494d]/40 hover:text-white hover:border-[#32D7FF]/40'
          }`}
          title="Support Helpline (Tech: 7387811057 | Mgmt: 9209003249)"
        >
          <Phone className="w-3.5 h-3.5 text-[#32D7FF]" />
          <span className="hidden md:inline">Helpline</span>
        </button>

        {/* Parity Notification Alert */}
        <button
          onClick={() => onNavigate('competitors')}
          className="relative p-2 rounded-xl bg-[#121826] border border-[#3c494d]/40 hover:text-[#32D7FF] text-[#bbc9ce] transition-colors cursor-pointer"
          title="Rate Parity & Market Alerts"
        >
          <Bell className="w-4 h-4" />
          {hasParityAlert && (
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#ffb4ab] animate-ping" />
          )}
        </button>

        {/* User Profile / Auth State */}
        {user ? (
          <div className="flex items-center gap-2 pl-1 border-l border-[#3c494d]/30">
            <div className="hidden lg:flex flex-col text-right">
              <div className="flex items-center justify-end gap-1">
                <span className="text-xs font-bold text-white truncate max-w-[130px]">{user?.name || 'User'}</span>
                {user?.provider === 'google' && (
                  <span title="Authenticated via Google Workspace" className="shrink-0 w-3 h-3 bg-white rounded-full flex items-center justify-center p-[1px]">
                    <svg className="w-2.5 h-2.5" viewBox="0 0 24 24">
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                    </svg>
                  </span>
                )}
              </div>
              <span className="text-[9px] text-[#32D7FF] capitalize truncate max-w-[130px]">
                {user?.provider === 'google' ? 'Google Executive' : (user?.role || 'operator').replace('_', ' ')}
              </span>
            </div>
            <div className="relative w-8 h-8 rounded-full bg-gradient-to-tr from-[#32D7FF] to-[#8B7CFF] p-[1px]">
              {user?.avatarUrl ? (
                <img
                  src={user.avatarUrl}
                  alt={user.name}
                  className="w-full h-full rounded-full object-cover"
                />
              ) : (
                <div className="w-full h-full rounded-full bg-[#0c101d] flex items-center justify-center text-xs font-bold text-[#32D7FF]">
                  {(user?.name || 'U').charAt(0).toUpperCase()}
                </div>
              )}
            </div>
            <button
              onClick={onLogout}
              title="Sign Out to Login Page"
              className="p-1.5 rounded-xl text-[#bbc9ce] hover:text-[#ffb4ab] hover:bg-[#ffb4ab]/10 transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <button
            onClick={onOpenAuth}
            className="btn-primary flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold shadow-md cursor-pointer"
          >
            <LogIn className="w-3.5 h-3.5" />
            <span>Sign In</span>
          </button>
        )}
      </div>
    </header>
  );
};
