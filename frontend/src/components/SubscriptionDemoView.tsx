import React, { useState } from 'react';
import { 
  Check, 
  Sparkles, 
  ShieldCheck, 
  Zap, 
  Building2, 
  RefreshCw, 
  ArrowLeft,
  Crown
} from 'lucide-react';
import { User, HotelProperty } from '../types';

interface SubscriptionDemoViewProps {
  user: User | null;
  activeHotel: HotelProperty;
  onResetDemoData: () => void;
  onBack?: () => void;
  onNavigate?: (tab: string) => void;
}

export const SubscriptionDemoView: React.FC<SubscriptionDemoViewProps> = ({
  user,
  activeHotel,
  onResetDemoData,
  onBack,
  onNavigate,
}) => {
  const [resetSuccess, setResetSuccess] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<'basic' | 'pro'>('pro');
  const [subscribedToast, setSubscribedToast] = useState<string | null>(null);

  const handleReset = () => {
    onResetDemoData();
    setResetSuccess(true);
    setTimeout(() => setResetSuccess(false), 3000);
  };

  const handleSelectPlan = (planId: 'basic' | 'pro', planName: string) => {
    setSelectedPlan(planId);
    setSubscribedToast(`Successfully selected ${planName} Plan! AI RMS features enabled for ${activeHotel.name}.`);
    setTimeout(() => setSubscribedToast(null), 4000);
  };

  const handleBack = () => {
    if (onBack) onBack();
    else if (onNavigate) onNavigate('dashboard');
  };

  return (
    <div className="space-y-8 animate-fade-in pb-12 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            onClick={handleBack}
            className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-[#111827] border border-[#3c494d]/40 text-xs font-semibold text-[#32D7FF] hover:bg-[#32D7FF]/10 transition-all cursor-pointer shadow-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Dashboard</span>
          </button>
          <div>
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-white flex items-center gap-2">
              <Crown className="w-6 h-6 text-[#32D7FF]" />
              <span>REVORA Subscription Plans</span>
            </h1>
            <p className="text-sm text-[#bbc9ce] mt-0.5">
              Transparent, high-ROI revenue optimization pricing for hotels in Nashik and Maharashtra
            </p>
          </div>
        </div>

        <button
          onClick={handleReset}
          className="btn-ghost px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 cursor-pointer border-[#32D7FF]/40 text-[#32D7FF] self-start sm:self-auto"
        >
          <RefreshCw className="w-4 h-4" />
          <span>Reset Demo Data</span>
        </button>
      </div>

      {resetSuccess && (
        <div className="p-3 bg-[#61fbd8]/15 border border-[#61fbd8]/40 rounded-xl text-xs text-[#61fbd8] flex items-center gap-2 animate-fade-in">
          <ShieldCheck className="w-4 h-4" />
          <span>Sandbox telemetry has been restored to factory baseline state.</span>
        </div>
      )}

      {subscribedToast && (
        <div className="p-3.5 bg-[#32D7FF]/15 border border-[#32D7FF]/40 rounded-xl text-xs text-[#32D7FF] flex items-center justify-between animate-fade-in shadow-lg">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4" />
            <span className="font-medium">{subscribedToast}</span>
          </div>
          <span className="text-[10px] font-mono uppercase bg-[#32D7FF]/20 px-2 py-0.5 rounded">Active Tier</span>
        </div>
      )}

      {/* Plan Cards Grid: Exactly Basic (₹1,599) & Pro (₹3,500) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
        {/* BASIC PLAN */}
        <div className={`glass-panel rounded-2xl p-7 flex flex-col justify-between relative border transition-all ${
          selectedPlan === 'basic' 
            ? 'border-[#32D7FF]/60 shadow-[0_0_25px_rgba(50,215,255,0.15)] bg-[#0f1526]/90' 
            : 'border-[#3c494d]/40 hover:border-[#3c494d]/70'
        }`}>
          <div>
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-2xl font-bold text-white">Basic</h2>
              <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-[#1e293b] text-[#bbc9ce] border border-[#3c494d]/40">
                Up to 30 rooms
              </span>
            </div>
            
            <p className="text-xs text-[#869398] mb-6">
              For small hotels, lodges, and guesthouses looking to automate daily rate changes.
            </p>

            <div className="mb-6 pb-6 border-b border-[#3c494d]/30">
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-extrabold text-white font-mono">₹1,599</span>
                <span className="text-sm text-[#869398]">/month</span>
              </div>
              <p className="text-[11px] text-[#61FBD8] mt-1 font-mono">Billed monthly • Cancel anytime</p>
            </div>

            <div className="space-y-3 text-xs text-[#e0e2ee] mb-8">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#869398] mb-2">
                Included Features:
              </div>
              <div className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#61fbd8] shrink-0 mt-0.5" />
                <span>Revenue dashboard</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#61fbd8] shrink-0 mt-0.5" />
                <span>Occupancy tracking</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#61fbd8] shrink-0 mt-0.5" />
                <span>Basic analytics</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#61fbd8] shrink-0 mt-0.5" />
                <span>Room pricing management</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#61fbd8] shrink-0 mt-0.5" />
                <span>Basic AI recommendations</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#61fbd8] shrink-0 mt-0.5" />
                <span>Hotel performance overview</span>
              </div>
            </div>
          </div>

          <button
            onClick={() => handleSelectPlan('basic', 'Basic')}
            className={`w-full py-3 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              selectedPlan === 'basic'
                ? 'bg-[#1e293b] text-[#32D7FF] border border-[#32D7FF]/50 shadow-sm'
                : 'btn-ghost border-[#3c494d]/60 text-white hover:border-[#32D7FF]/40'
            }`}
          >
            {selectedPlan === 'basic' ? 'Current Selection' : 'Choose Basic'}
          </button>
        </div>

        {/* PRO PLAN (MOST POPULAR) */}
        <div className={`glass-panel rounded-2xl p-7 flex flex-col justify-between relative border-2 transition-all ${
          selectedPlan === 'pro'
            ? 'border-[#32D7FF] shadow-[0_0_35px_rgba(50,215,255,0.25)] bg-[#0d162a]'
            : 'border-[#32D7FF]/60 hover:border-[#32D7FF]'
        }`}>
          {/* MOST POPULAR BADGE */}
          <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-[#32D7FF] to-[#8B7CFF] text-[#070A12] text-[11px] font-black uppercase tracking-wider shadow-lg flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            <span>MOST POPULAR</span>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <h2 className="text-2xl font-bold text-white">Pro</h2>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#8B7CFF]/20 text-[#8B7CFF] border border-[#8B7CFF]/40 font-bold">
                  AI FULL SUITE
                </span>
              </div>
              <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-[#32D7FF]/15 text-[#32D7FF] border border-[#32D7FF]/40 font-bold">
                Up to 75 rooms
              </span>
            </div>
            
            <p className="text-xs text-[#869398] mb-6">
              For mid-level hotels, business boutique properties, and resorts wanting full yield optimization.
            </p>

            <div className="mb-6 pb-6 border-b border-[#3c494d]/30">
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-extrabold text-white font-mono text-[#32D7FF]">₹3,500</span>
                <span className="text-sm text-[#869398]">/month</span>
              </div>
              <p className="text-[11px] text-[#61FBD8] mt-1 font-mono">Billed monthly • Complete feature suite</p>
            </div>

            <div className="space-y-3 text-xs text-[#e0e2ee] mb-8">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#32D7FF] mb-2 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#32D7FF]" />
                <span>Includes everything in Basic plus:</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#32D7FF] shrink-0 mt-0.5" />
                <span className="font-semibold text-white">AI Revenue Analytics</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#32D7FF] shrink-0 mt-0.5" />
                <span className="font-semibold text-white">Advanced demand forecasting</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#32D7FF] shrink-0 mt-0.5" />
                <span className="font-semibold text-white">Advanced pricing recommendations</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#32D7FF] shrink-0 mt-0.5" />
                <span className="font-semibold text-white">Revenue optimization insights</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#32D7FF] shrink-0 mt-0.5" />
                <span className="font-semibold text-white">Advanced hotel analytics</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#32D7FF] shrink-0 mt-0.5" />
                <span className="font-semibold text-white">AI performance recommendations</span>
              </div>
            </div>
          </div>

          <button
            onClick={() => handleSelectPlan('pro', 'Pro')}
            className="w-full py-3 rounded-xl text-xs font-bold btn-primary flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(50,215,255,0.4)] cursor-pointer"
          >
            <Zap className="w-4 h-4 text-[#070A12]" />
            <span>{selectedPlan === 'pro' ? 'Active Plan (Choose Pro)' : 'Choose Pro'}</span>
          </button>
        </div>
      </div>

      {/* Enterprise Contact Note */}
      <div className="p-5 rounded-2xl bg-[#0e1424] border border-[#3c494d]/40 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#8B7CFF]/15 border border-[#8B7CFF]/30 flex items-center justify-center text-[#8B7CFF]">
            <Building2 className="w-5 h-5" />
          </div>
          <div>
            <div className="font-bold text-white text-sm">Need a custom plan for 75+ rooms or multi-hotel chains?</div>
            <div className="text-[#869398]">Speak with our hotel management onboarding team directly.</div>
          </div>
        </div>
        <a
          href="tel:9209003249"
          className="btn-ghost px-4 py-2 rounded-xl text-xs font-bold text-[#32D7FF] border-[#32D7FF]/40 hover:bg-[#32D7FF]/10 shrink-0"
        >
          Call Management: 9209003249
        </a>
      </div>
    </div>
  );
};

