import React, { useState } from 'react';
import { 
  Phone, 
  Wrench, 
  Briefcase, 
  ArrowLeft, 
  Copy, 
  Check, 
  MessageSquare, 
  Clock, 
  ShieldCheck, 
  Send, 
  Building2, 
  Sparkles,
  HelpCircle,
  Headphones
} from 'lucide-react';
import { HotelProperty } from '../types';

interface HelplineViewProps {
  onBack: () => void;
  activeHotel?: HotelProperty;
}

export const HelplineView: React.FC<HelplineViewProps> = ({ onBack, activeHotel }) => {
  const [copiedNumber, setCopiedNumber] = useState<string | null>(null);
  const [ticketSent, setTicketSent] = useState(false);
  const [formData, setFormData] = useState({
    name: 'Pranav Zalte',
    phone: '7387811057',
    hotel: activeHotel?.name || 'Grand Revora Nashik Resort & Vineyard',
    category: 'Technical Bug / Integration',
    message: '',
  });

  const copyToClipboard = (num: string) => {
    navigator.clipboard.writeText(num);
    setCopiedNumber(num);
    setTimeout(() => setCopiedNumber(null), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTicketSent(true);
    setTimeout(() => {
      setTicketSent(false);
      setFormData((prev) => ({ ...prev, message: '' }));
    }, 4000);
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-6xl mx-auto pb-12">
      {/* Top Header & Navigation */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-[#111827] border border-[#3c494d]/40 text-xs font-semibold text-[#32D7FF] hover:bg-[#32D7FF]/10 transition-all cursor-pointer shadow-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Dashboard</span>
          </button>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
              <Headphones className="w-6 h-6 text-[#32D7FF]" />
              <span>Revora Support & Helpline</span>
            </h1>
            <p className="text-xs text-[#869398]">
              Direct communication channels for Nashik hospitality partners, technical ops & revenue leadership
            </p>
          </div>
        </div>

        {/* Live Support Status */}
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#10192e] border border-[#32D7FF]/30 text-xs text-[#61FBD8]">
          <span className="w-2.5 h-2.5 rounded-full bg-[#61FBD8] animate-pulse" />
          <span className="font-semibold">Priority Helpline Online (24/7 IST)</span>
        </div>
      </div>

      {/* Two Main Support Contact Bento Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* CATEGORY 1: TECHNICAL SUPPORT */}
        <div className="glass-panel rounded-2xl p-6 border border-[#32D7FF]/30 shadow-xl relative overflow-hidden group hover:border-[#32D7FF]/60 transition-all">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#32D7FF] to-[#168FC2]" />
          
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-[#32D7FF]/15 border border-[#32D7FF]/40 flex items-center justify-center text-[#32D7FF] shadow-[0_0_15px_rgba(50,215,255,0.2)]">
                <Wrench className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-[#32D7FF]/20 text-[#32D7FF] font-bold border border-[#32D7FF]/30">
                  CATEGORY 1
                </span>
                <h2 className="text-lg font-bold text-white mt-1">TECHNICAL SUPPORT</h2>
              </div>
            </div>
            <span className="text-xs text-[#61FBD8] font-mono font-semibold">24/7 Priority</span>
          </div>

          <div className="text-xs text-[#bbc9ce] mb-5">
            <p className="font-semibold text-white mb-2">Assistance provided for:</p>
            <ul className="space-y-1.5 text-xs text-[#bbc9ce]">
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-[#32D7FF]" />
                <span>Login problems</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-[#32D7FF]" />
                <span>System issues</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-[#32D7FF]" />
                <span>Dashboard problems</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-[#32D7FF]" />
                <span>Technical errors & bug fixes</span>
              </li>
            </ul>
          </div>

          {/* Primary Phone Box */}
          <div className="p-4 rounded-xl bg-[#0a0f1d] border border-[#3c494d]/50 mb-6">
            <div className="text-[10px] uppercase font-bold text-[#869398] mb-1">
              Technical Support Helpline
            </div>
            <div className="flex items-center justify-between">
              <a
                href="tel:7387811057"
                className="text-2xl font-bold font-mono text-white tracking-wider hover:text-[#32D7FF] transition-colors"
              >
                7387811057
              </a>
              <button
                onClick={() => copyToClipboard('7387811057')}
                className="p-2 rounded-lg bg-[#182133] hover:bg-[#32D7FF]/20 text-[#bbc9ce] hover:text-[#32D7FF] transition-colors cursor-pointer"
                title="Copy phone number"
              >
                {copiedNumber === '7387811057' ? (
                  <Check className="w-4 h-4 text-[#61FBD8]" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <a
              href="tel:7387811057"
              className="btn-primary py-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(50,215,255,0.3)] text-center cursor-pointer"
            >
              <Phone className="w-4 h-4 text-[#070A12]" />
              <span>Call Tech Team</span>
            </a>
            <a
              href="https://wa.me/917387811057?text=Hello%20Revora%20Technical%20Support%2C%20I%20need%20assistance%20with%20my%20hotel%20RMS."
              target="_blank"
              rel="noreferrer"
              className="btn-ghost py-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 text-center cursor-pointer border-[#3c494d]/50"
            >
              <MessageSquare className="w-4 h-4 text-[#32D7FF]" />
              <span>WhatsApp Tech Support</span>
            </a>
          </div>
        </div>

        {/* CATEGORY 2: MANAGEMENT */}
        <div className="glass-panel rounded-2xl p-6 border border-[#8B7CFF]/30 shadow-xl relative overflow-hidden group hover:border-[#8B7CFF]/60 transition-all">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#8B7CFF] to-[#6366F1]" />
          
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-[#8B7CFF]/15 border border-[#8B7CFF]/40 flex items-center justify-center text-[#8B7CFF] shadow-[0_0_15px_rgba(139,124,255,0.2)]">
                <Briefcase className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-[#8B7CFF]/20 text-[#8B7CFF] font-bold border border-[#8B7CFF]/30">
                  CATEGORY 2
                </span>
                <h2 className="text-lg font-bold text-white mt-1">MANAGEMENT</h2>
              </div>
            </div>
            <span className="text-xs text-[#c7bfff] font-mono font-semibold">Business Advisory</span>
          </div>

          <div className="text-xs text-[#bbc9ce] mb-5">
            <p className="font-semibold text-white mb-2">Assistance provided for:</p>
            <ul className="space-y-1.5 text-xs text-[#bbc9ce]">
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-[#8B7CFF]" />
                <span>Subscription queries</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-[#8B7CFF]" />
                <span>Business queries & commercial terms</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-[#8B7CFF]" />
                <span>Hotel onboarding & cluster setup</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-[#8B7CFF]" />
                <span>Management & strategic requests</span>
              </li>
            </ul>
          </div>

          {/* Primary Phone Box */}
          <div className="p-4 rounded-xl bg-[#0a0f1d] border border-[#3c494d]/50 mb-6">
            <div className="text-[10px] uppercase font-bold text-[#869398] mb-1">
              Executive Management Line
            </div>
            <div className="flex items-center justify-between">
              <a
                href="tel:9209003249"
                className="text-2xl font-bold font-mono text-white tracking-wider hover:text-[#8B7CFF] transition-colors"
              >
                9209003249
              </a>
              <button
                onClick={() => copyToClipboard('9209003249')}
                className="p-2 rounded-lg bg-[#182133] hover:bg-[#8B7CFF]/20 text-[#bbc9ce] hover:text-[#8B7CFF] transition-colors cursor-pointer"
                title="Copy phone number"
              >
                {copiedNumber === '9209003249' ? (
                  <Check className="w-4 h-4 text-[#61FBD8]" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <a
              href="tel:9209003249"
              className="btn-ai py-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(139,124,255,0.3)] text-center cursor-pointer"
            >
              <Phone className="w-4 h-4 text-white" />
              <span>Call Management</span>
            </a>
            <a
              href="https://wa.me/919209003249?text=Hello%20Revora%20Management%2C%20I%20would%20like%20to%20discuss%20hotel%20onboarding%20and%20subscriptions."
              target="_blank"
              rel="noreferrer"
              className="btn-ghost py-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 text-center cursor-pointer border-[#3c494d]/50"
            >
              <MessageSquare className="w-4 h-4 text-[#8B7CFF]" />
              <span>WhatsApp Management</span>
            </a>
          </div>
        </div>
      </div>

      {/* Priority Callback / Support Ticket Form */}
      <div className="glass-panel rounded-2xl p-6 border border-[#3c494d]/40 shadow-xl relative overflow-hidden">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#32D7FF]" />
            <h3 className="text-base font-bold text-white">Instant Priority Inquiry & Callback Request</h3>
          </div>
          <span className="text-[11px] text-[#869398] font-mono">Response within &lt; 15 mins</span>
        </div>

        {ticketSent ? (
          <div className="p-4 bg-[#61FBD8]/15 border border-[#61FBD8]/40 rounded-xl text-xs text-[#61FBD8] flex items-center gap-3">
            <Check className="w-5 h-5 shrink-0" />
            <div>
              <div className="font-bold">Inquiry Dispatched Successfully!</div>
              <div className="text-[11px] text-[#bbc9ce] mt-0.5">
                Our support team has received your request and will call you on <strong>{formData.phone}</strong> shortly.
              </div>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block text-[#bbc9ce] font-medium mb-1">Your Full Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                className="w-full px-3 py-2 bg-[#0e1320] border border-[#3c494d]/50 rounded-xl text-white focus:outline-none focus:border-[#32D7FF]"
              />
            </div>
            <div>
              <label className="block text-[#bbc9ce] font-medium mb-1">Phone Number for Callback</label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                required
                className="w-full px-3 py-2 bg-[#0e1320] border border-[#3c494d]/50 rounded-xl text-white focus:outline-none focus:border-[#32D7FF]"
              />
            </div>
            <div>
              <label className="block text-[#bbc9ce] font-medium mb-1">Hotel Property Name</label>
              <input
                type="text"
                value={formData.hotel}
                onChange={(e) => setFormData({ ...formData, hotel: e.target.value })}
                required
                className="w-full px-3 py-2 bg-[#0e1320] border border-[#3c494d]/50 rounded-xl text-white focus:outline-none focus:border-[#32D7FF]"
              />
            </div>
            <div>
              <label className="block text-[#bbc9ce] font-medium mb-1">Inquiry Department</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full px-3 py-2 bg-[#0e1320] border border-[#3c494d]/50 rounded-xl text-white focus:outline-none focus:border-[#32D7FF]"
              >
                <option value="Technical Bug / Integration">Technical Team (7387811057)</option>
                <option value="Revenue & Business Strategy">Management Advisory (9209003249)</option>
                <option value="PMS Channel Manager Integration">Channel Manager / OTA Integration</option>
                <option value="Custom Pricing Algorithm Rule">Custom Pricing Algorithm Rule</option>
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className="block text-[#bbc9ce] font-medium mb-1">Inquiry Details or Issue Description</label>
              <textarea
                rows={3}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Describe your query, rate optimization question, or system requirement..."
                required
                className="w-full px-3 py-2 bg-[#0e1320] border border-[#3c494d]/50 rounded-xl text-white focus:outline-none focus:border-[#32D7FF]"
              />
            </div>
            <div className="sm:col-span-2 flex justify-end">
              <button
                type="submit"
                className="btn-primary px-6 py-2.5 rounded-xl font-bold flex items-center gap-2 cursor-pointer"
              >
                <Send className="w-4 h-4 text-[#070A12]" />
                <span>Submit Priority Inquiry</span>
              </button>
            </div>
          </form>
        )}
      </div>

      {/* SLA & Regional Guarantee */}
      <div className="p-4 rounded-xl bg-[#111827]/70 border border-[#3c494d]/30 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#869398]">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-[#61FBD8]" />
          <span>Nashik Regional Support Office: Ambad & Mumbai Naka Commercial Node</span>
        </div>
        <div className="text-[#bbc9ce] font-medium">
          Direct Line Hours: <strong>24 Hours x 7 Days</strong>
        </div>
      </div>
    </div>
  );
};
