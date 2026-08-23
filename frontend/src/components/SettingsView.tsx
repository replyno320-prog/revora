import React, { useState } from 'react';
import { 
  Settings, 
  ArrowLeft, 
  ShieldCheck, 
  Sliders, 
  Bell, 
  Globe, 
  Save, 
  Check, 
  RotateCcw, 
  Building2,
  Sparkles,
  Smartphone,
  Lock
} from 'lucide-react';
import { User, HotelProperty } from '../types';

interface SettingsViewProps {
  onBack: () => void;
  user: User | null;
  activeHotel: HotelProperty;
  currency: 'INR' | 'USD';
  onToggleCurrency: () => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  onBack,
  user,
  activeHotel,
  currency,
  onToggleCurrency,
}) => {
  const [saved, setSaved] = useState(false);
  const [maxSurge, setMaxSurge] = useState(40);
  const [minFloor, setMinFloor] = useState(2500);
  const [autoApplyLowRisk, setAutoApplyLowRisk] = useState(true);
  const [smsAlerts, setSmsAlerts] = useState(true);
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [whatsappParityAlerts, setWhatsappParityAlerts] = useState(true);
  const [notificationPhone, setNotificationPhone] = useState('7387811057');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-5xl mx-auto pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-[#111827] border border-[#3c494d]/40 text-xs font-semibold text-[#32D7FF] hover:bg-[#32D7FF]/10 transition-all cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Dashboard</span>
          </button>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
              <Settings className="w-6 h-6 text-[#32D7FF]" />
              <span>Revenue Engine Settings</span>
            </h1>
            <p className="text-xs text-[#869398]">
              Configure algorithmic yield guardrails, channel parity tolerances, and telemetry alerts for {activeHotel.name}
            </p>
          </div>
        </div>

        {saved && (
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#61FBD8]/15 border border-[#61FBD8]/40 text-xs text-[#61FBD8]">
            <Check className="w-4 h-4" />
            <span>Settings Saved Successfully!</span>
          </div>
        )}
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* Section 0: Authenticated Enterprise Profile & Google Workspace */}
        {user && (
          <div className="glass-panel rounded-2xl p-6 border border-[#3c494d]/40 shadow-xl relative overflow-hidden">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#32D7FF]" />
                <h2 className="text-base font-bold text-white">Active Session & Identity</h2>
              </div>
              {user.provider === 'google' ? (
                <span className="px-2.5 py-1 rounded-full bg-white/10 border border-white/20 text-white text-xs font-semibold flex items-center gap-1.5 shadow-sm">
                  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                  </svg>
                  Google Workspace SSO
                </span>
              ) : (
                <span className="px-2.5 py-1 rounded-full bg-[#32D7FF]/15 border border-[#32D7FF]/30 text-[#32D7FF] text-xs font-semibold">
                  Corporate Verified
                </span>
              )}
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 p-4 rounded-xl bg-[#0e1320] border border-[#3c494d]/40">
              <div className="relative">
                {user.avatarUrl ? (
                  <img
                    src={user.avatarUrl}
                    alt={user.name}
                    className="w-14 h-14 rounded-full object-cover border-2 border-[#32D7FF] shadow-md"
                  />
                ) : (
                  <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-[#32D7FF] to-[#8B7CFF] flex items-center justify-center text-lg font-bold text-[#070A12]">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                )}
                {user.provider === 'google' && (
                  <span className="absolute -bottom-1 -right-1 w-5 h-5 bg-white rounded-full flex items-center justify-center p-0.5 shadow">
                    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24">
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                    </svg>
                  </span>
                )}
              </div>

              <div className="flex-1 min-w-0 space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-base font-bold text-white truncate">{user.name}</span>
                  <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-[#8B7CFF]/20 text-[#8B7CFF] border border-[#8B7CFF]/30 font-semibold">
                    {user.role.replace('_', ' ')}
                  </span>
                </div>
                <div className="text-xs text-[#32D7FF] font-mono">{user.email}</div>
                <div className="text-[11px] text-[#869398]">
                  Session logged at: <strong className="text-[#bbc9ce]">{user.loginTime || 'Active Session'}</strong>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Section 1: AI Pricing Guardrails */}
        <div className="glass-panel rounded-2xl p-6 border border-[#3c494d]/40 shadow-xl">
          <div className="flex items-center gap-2 mb-4">
            <Sliders className="w-5 h-5 text-[#32D7FF]" />
            <h2 className="text-base font-bold text-white">AI Dynamic Pricing Guardrails</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-xs">
            <div>
              <label className="block text-[#bbc9ce] font-medium mb-1.5">
                Maximum Rate Surge Cap (% Above Base)
              </label>
              <div className="flex items-center gap-3">
                <input
                  type="range"
                  min="10"
                  max="100"
                  value={maxSurge}
                  onChange={(e) => setMaxSurge(Number(e.target.value))}
                  className="flex-1 accent-[#32D7FF]"
                />
                <span className="font-mono font-bold text-white bg-[#0e1320] px-3 py-1 rounded-lg border border-[#3c494d]/50 w-16 text-center">
                  +{maxSurge}%
                </span>
              </div>
              <p className="text-[11px] text-[#869398] mt-1">
                Prevents algorithm from pricing higher than +{maxSurge}% above base during peak compression.
              </p>
            </div>

            <div>
              <label className="block text-[#bbc9ce] font-medium mb-1.5">
                Hard Minimum Floor Price (₹)
              </label>
              <input
                type="number"
                value={minFloor}
                onChange={(e) => setMinFloor(Number(e.target.value))}
                className="w-full px-3 py-2 bg-[#0e1320] border border-[#3c494d]/50 rounded-xl text-white font-mono focus:outline-none focus:border-[#32D7FF]"
              />
              <p className="text-[11px] text-[#869398] mt-1">
                Absolute minimum rate protection to cover marginal housekeeping & utility costs.
              </p>
            </div>

            <div className="sm:col-span-2 pt-2 border-t border-[#3c494d]/30">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={autoApplyLowRisk}
                  onChange={(e) => setAutoApplyLowRisk(e.target.checked)}
                  className="w-4 h-4 accent-[#32D7FF] rounded"
                />
                <div>
                  <div className="font-bold text-white">Auto-Pilot Mode for Low-Risk Midweek Yielding</div>
                  <div className="text-[11px] text-[#869398]">
                    Automatically push small ±5% rate tweaks directly to Channel Manager without requiring manual confirmation.
                  </div>
                </div>
              </label>
            </div>
          </div>
        </div>

        {/* Section 2: Real-time Telemetry & Parity Alerts */}
        <div className="glass-panel rounded-2xl p-6 border border-[#3c494d]/40 shadow-xl">
          <div className="flex items-center gap-2 mb-4">
            <Bell className="w-5 h-5 text-[#8B7CFF]" />
            <h2 className="text-base font-bold text-white">Instant Notifications & OTA Parity Alerts</h2>
          </div>

          <div className="space-y-4 text-xs">
            <div>
              <label className="block text-[#bbc9ce] font-medium mb-1">
                Revenue Alert Mobile Phone Number (WhatsApp / SMS)
              </label>
              <div className="relative max-w-sm">
                <Smartphone className="w-4 h-4 text-[#869398] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="tel"
                  value={notificationPhone}
                  onChange={(e) => setNotificationPhone(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-[#0e1320] border border-[#3c494d]/50 rounded-xl text-white font-mono focus:outline-none focus:border-[#8B7CFF]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              <label className="flex items-center gap-2.5 p-3 rounded-xl bg-[#0e1320] border border-[#3c494d]/40 cursor-pointer">
                <input
                  type="checkbox"
                  checked={whatsappParityAlerts}
                  onChange={(e) => setWhatsappParityAlerts(e.target.checked)}
                  className="accent-[#8B7CFF]"
                />
                <span className="text-white font-semibold">WhatsApp Parity Alerts</span>
              </label>

              <label className="flex items-center gap-2.5 p-3 rounded-xl bg-[#0e1320] border border-[#3c494d]/40 cursor-pointer">
                <input
                  type="checkbox"
                  checked={emailAlerts}
                  onChange={(e) => setEmailAlerts(e.target.checked)}
                  className="accent-[#8B7CFF]"
                />
                <span className="text-white font-semibold">Daily Email Digest</span>
              </label>

              <label className="flex items-center gap-2.5 p-3 rounded-xl bg-[#0e1320] border border-[#3c494d]/40 cursor-pointer">
                <input
                  type="checkbox"
                  checked={smsAlerts}
                  onChange={(e) => setSmsAlerts(e.target.checked)}
                  className="accent-[#8B7CFF]"
                />
                <span className="text-white font-semibold">Critical SMS Flash</span>
              </label>
            </div>
          </div>
        </div>

        {/* Section 3: Currency & Regional Configuration */}
        <div className="glass-panel rounded-2xl p-6 border border-[#3c494d]/40 shadow-xl">
          <div className="flex items-center gap-2 mb-4">
            <Globe className="w-5 h-5 text-[#61FBD8]" />
            <h2 className="text-base font-bold text-white">Currency & Regional Preferences</h2>
          </div>

          <div className="flex items-center justify-between text-xs">
            <div>
              <div className="font-bold text-white">Default Currency Display</div>
              <div className="text-[11px] text-[#869398]">
                Currently viewing in <strong className="text-[#32D7FF]">{currency === 'INR' ? 'Indian Rupee (₹ INR)' : 'US Dollar ($ USD)'}</strong>
              </div>
            </div>
            <button
              type="button"
              onClick={onToggleCurrency}
              className="btn-ghost px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer"
            >
              Switch to {currency === 'INR' ? 'USD ($)' : 'INR (₹)'}
            </button>
          </div>
        </div>

        {/* Submit Buttons */}
        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={onBack}
            className="btn-ghost px-5 py-2.5 rounded-xl text-xs font-semibold cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="btn-primary px-6 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 cursor-pointer"
          >
            <Save className="w-4 h-4 text-[#070A12]" />
            <span>Save Configuration</span>
          </button>
        </div>
      </form>
    </div>
  );
};
