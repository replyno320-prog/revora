import React, { useState, useRef, useEffect } from 'react';
import { 
  Sparkles, 
  Send, 
  Bot, 
  User as UserIcon, 
  Zap, 
  TrendingUp, 
  Building2, 
  Layers,
  ArrowRight,
  ArrowLeft
} from 'lucide-react';
import { AIChatMessage, RevenueKPIs, RoomTypeData, HotelProperty, User } from '../types';

interface AICheChatViewProps {
  messages: AIChatMessage[];
  onSendMessage: (text: string) => void;
  isLoading: boolean;
  kpis: RevenueKPIs;
  rooms: RoomTypeData[];
  activeHotel: HotelProperty;
  user?: User | null;
  onBack?: () => void;
  onNavigate?: (tab: string) => void;
}

export const AICheChatView: React.FC<AICheChatViewProps> = ({
  messages,
  onSendMessage,
  isLoading,
  kpis,
  rooms,
  activeHotel,
  user,
  onBack,
  onNavigate,
}) => {
  const [inputText, setInputText] = useState('');
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const handleBack = () => {
    if (onBack) onBack();
    else if (onNavigate) onNavigate('dashboard');
  };

  const quickPrompts = [
    'How is my hotel performing today?',
    'What should I price my rooms at this weekend?',
    'Which hotels have the highest occupancy?',
    'How can I increase my revenue?',
    'Which rooms should I increase pricing for?',
    'Give me this week\'s revenue forecast.',
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || isLoading) return;
    onSendMessage(inputText);
    setInputText('');
  };

  const handleChipClick = (prompt: string) => {
    if (isLoading) return;
    onSendMessage(prompt);
  };

  return (
    <div className="space-y-6 animate-fade-in pb-12 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            onClick={handleBack}
            className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-[#111827] border border-[#3c494d]/40 text-xs font-semibold text-[#32D7FF] hover:bg-[#32D7FF]/10 transition-all cursor-pointer shadow-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Dashboard</span>
          </button>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-white flex items-center gap-2.5">
                <span className="p-2 rounded-xl bg-[#32D7FF]/20 border border-[#32D7FF]/40 text-[#32D7FF] shadow-[0_0_15px_rgba(50,215,255,0.3)]">
                  <Sparkles className="w-5 h-5" />
                </span>
                RevAI Revenue Assistant
              </h1>
              <span className="px-2.5 py-0.5 rounded-full bg-[#32D7FF]/15 text-[#32D7FF] text-xs font-semibold border border-[#32D7FF]/30">
                REVORA AI Core
              </span>
            </div>
            <p className="text-sm text-[#bbc9ce] mt-0.5">
              Grounded hospitality yield intelligence for <strong className="text-[#32D7FF]">{activeHotel.name}</strong>
            </p>
          </div>
        </div>
      </div>

      {/* Live Hotel Context Telemetry Pill */}
      <div className="p-3.5 bg-[#111827] border border-[#3c494d]/40 rounded-2xl flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2 text-[#bbc9ce]">
          <span className="w-2 h-2 rounded-full bg-[#61fbd8] animate-pulse" />
          <span>Active Context: <strong className="text-white">Occupancy {kpis.occupancyRate}%</strong> | <strong className="text-[#32D7FF]">ADR ₹{kpis.adr.toLocaleString()}</strong> | <strong className="text-[#61fbd8]">RevPAR ₹{kpis.revpar.toLocaleString()}</strong></span>
        </div>
        <span className="text-[10px] text-[#869398] uppercase font-mono">
          Context Refreshed Live
        </span>
      </div>

      {/* Quick Question Chips */}
      <div className="flex flex-wrap gap-2">
        {quickPrompts.map((p, idx) => (
          <button
            key={idx}
            onClick={() => handleChipClick(p)}
            className="px-3 py-1.5 rounded-xl bg-[#181b24] border border-[#3c494d]/40 hover:border-[#8B7CFF]/60 text-xs text-[#e0e2ee] hover:text-[#8B7CFF] transition-all cursor-pointer flex items-center gap-1.5"
          >
            <Sparkles className="w-3 h-3 text-[#8B7CFF]" />
            <span>{p}</span>
          </button>
        ))}
      </div>

      {/* Chat Messages Log */}
      <div className="glass-panel rounded-2xl p-6 min-h-[420px] max-h-[580px] overflow-y-auto space-y-4 flex flex-col">
        {messages.map((msg) => {
          const isUser = msg.role === 'user';

          return (
            <div
              key={msg.id}
              className={`flex gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}
            >
              {!isUser && (
                <div className="w-8 h-8 rounded-xl bg-[#8B7CFF]/20 border border-[#8B7CFF]/40 text-[#8B7CFF] flex items-center justify-center shrink-0">
                  <Bot className="w-4 h-4" />
                </div>
              )}

              <div
                className={`max-w-2xl rounded-2xl p-4 text-xs md:text-sm leading-relaxed ${
                  isUser
                    ? 'bg-[#32D7FF]/15 border border-[#32D7FF]/40 text-white rounded-br-none'
                    : 'bg-[#181b24]/90 border border-[#3c494d]/40 text-[#e0e2ee] rounded-bl-none shadow-lg'
                }`}
              >
                <div className="whitespace-pre-wrap">{msg.text}</div>
                <div className="text-[10px] text-[#869398] mt-2 flex items-center justify-between">
                  <span>{new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                  {!isUser && msg.source && (
                    <span className="text-[#8B7CFF] font-mono uppercase">{msg.source}</span>
                  )}
                </div>
              </div>

              {isUser && (
                <div className="w-8 h-8 rounded-xl bg-[#32D7FF]/20 border border-[#32D7FF]/40 text-[#32D7FF] flex items-center justify-center shrink-0 overflow-hidden">
                  {user?.avatarUrl ? (
                    <img src={user.avatarUrl} alt={user.name} className="w-full h-full object-cover rounded-xl" />
                  ) : (
                    <UserIcon className="w-4 h-4" />
                  )}
                </div>
              )}
            </div>
          );
        })}

        {isLoading && (
          <div className="flex gap-3 items-center text-xs text-[#8B7CFF] p-3 animate-pulse">
            <Bot className="w-5 h-5 animate-spin" />
            <span>AI Che is evaluating market compression and room elasticity...</span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Form */}
      <form onSubmit={handleSubmit} className="flex gap-3">
        <input
          type="text"
          placeholder="Ask AI Che about rate pacing, competitor pricing, or demand forecasts..."
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          className="flex-1 px-4 py-3 bg-[#181b24] border border-[#3c494d]/50 rounded-2xl text-xs md:text-sm text-white focus:outline-none focus:border-[#8B7CFF] transition-all"
        />
        <button
          type="submit"
          disabled={isLoading || !inputText.trim()}
          className="btn-ai px-6 py-3 rounded-2xl text-xs md:text-sm font-bold flex items-center gap-2 cursor-pointer shadow-[0_0_15px_rgba(139,124,255,0.4)] disabled:opacity-50"
        >
          <Send className="w-4 h-4" />
          <span>Send Query</span>
        </button>
      </form>
    </div>
  );
};
