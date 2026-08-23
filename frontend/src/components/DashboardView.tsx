import React, { useState } from 'react';
import { 
  Sparkles, 
  ArrowUpRight, 
  ArrowDownRight, 
  ArrowRight, 
  TrendingUp, 
  DollarSign, 
  Building, 
  CalendarCheck, 
  Download, 
  AlertTriangle, 
  ShieldCheck, 
  ChevronRight,
  Zap,
  Activity
} from 'lucide-react';
import { RevenueKPIs, RoomTypeData, HotelProperty, User } from '../types';

interface DashboardViewProps {
  kpis: RevenueKPIs;
  rooms: RoomTypeData[];
  activeHotel: HotelProperty;
  user?: User | null;
  currency?: 'INR' | 'USD';
  onNavigate: (tab: string) => void;
  onApplyRecommendation: () => void;
  onOpenRoomAnalysis: (room: RoomTypeData) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  kpis,
  rooms,
  activeHotel,
  user,
  onNavigate,
  onApplyRecommendation,
  onOpenRoomAnalysis,
}) => {
  const [chartRange, setChartRange] = useState<'7D' | '30D'>('7D');
  const [appliedToast, setAppliedToast] = useState(false);

  // Dynamic time-of-day greeting
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 17) return 'Good Afternoon';
    return 'Good Evening';
  };

  const displayName = user?.name ? user.name.split(' ')[0] : 'Executive';

  const formatMoney = (amountInINR: number) => {
    return `₹${amountInINR.toLocaleString('en-IN')}`;
  };

  const handleApplyHeroRate = () => {
    onApplyRecommendation();
    setAppliedToast(true);
    setTimeout(() => setAppliedToast(false), 3000);
  };

  // 7-day chart data points (in INR)
  const chartData7D = [
    { day: 'Mon', revenue: 142000, occ: 68 },
    { day: 'Tue', revenue: 156000, occ: 72 },
    { day: 'Wed', revenue: 168000, occ: 78 },
    { day: 'Thu', revenue: 184500, occ: 82 },
    { day: 'Fri', revenue: 220000, occ: 91 },
    { day: 'Sat', revenue: 255000, occ: 96 },
    { day: 'Sun', revenue: 195000, occ: 85 },
  ];

  const chartData30D = [
    { day: 'W1', revenue: 980000, occ: 71 },
    { day: 'W2', revenue: 1120000, occ: 75 },
    { day: 'W3', revenue: 1240000, occ: 80 },
    { day: 'W4 (Curr)', revenue: 1390000, occ: 84 },
  ];

  const heroRoom = (rooms || []).find((r) => r.id === 'room-deluxe') || (rooms || [])[0] || {
    id: 'room-deluxe',
    name: 'Deluxe Room',
    category: 'DELUXE',
    basePrice: 4200,
    currentPrice: 4200,
    recommendedPrice: 4800,
    aiAdjustmentPercent: 14,
    totalRooms: 20,
    bookedRooms: 16,
    occupancyPercent: 80,
  };

  return (
    <div className="space-y-8 animate-fade-in pb-12">
      {/* Top Header & Fast Actions */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-white font-sans">
              {getGreeting()}, {displayName}
            </h1>
            <span className="px-2.5 py-0.5 rounded-full bg-[#61fbd8]/10 border border-[#61fbd8]/30 text-[#61fbd8] text-xs font-semibold flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#61fbd8] animate-ping" />
              Live Yield Engine
            </span>
            {user?.provider === 'google' && (
              <span className="px-2 py-0.5 rounded-full bg-white/10 border border-white/20 text-white text-[11px] font-medium flex items-center gap-1.5 shadow-sm">
                <svg className="w-3 h-3" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                </svg>
                Google Verified
              </span>
            )}
          </div>
          <p className="text-sm text-[#bbc9ce] mt-1">
            Real-time pricing optimization & demand analytics for <span className="text-[#32D7FF] font-medium">{activeHotel?.name || 'Selected Property'}</span>
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => onNavigate('reports')}
            className="btn-ghost px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-2"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export Report</span>
          </button>
          <button
            onClick={() => onNavigate('pricing')}
            className="btn-primary px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-2 shadow-[0_0_15px_rgba(50,215,255,0.35)]"
          >
            <Zap className="w-3.5 h-3.5" />
            <span>Manage All Rates</span>
          </button>
        </div>
      </div>

      {/* Applied Success Toast */}
      {appliedToast && (
        <div className="p-3 bg-[#61fbd8]/15 border border-[#61fbd8]/40 rounded-xl text-xs text-[#61fbd8] flex items-center justify-between animate-fade-in">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4" />
            <span>AI Price Recommendation successfully synchronized across all active distribution channels!</span>
          </div>
          <span className="text-[10px] uppercase font-mono">Synced</span>
        </div>
      )}

      {/* Hero AI Price Recommendation Panel */}
      <div className="glass-card-ai rounded-2xl p-6 md:p-8 relative">
        <div className="ai-accent-bar rounded-l-2xl" />

        <div className="relative z-10 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
          <div className="flex-1 space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#c7bfff] uppercase tracking-wider">
                <Sparkles className="w-4 h-4 text-[#8B7CFF] glow-icon-violet" />
                AI PRICE RECOMMENDATION
              </div>
              <span className="px-2.5 py-0.5 rounded-full bg-[#ffb4ab]/15 border border-[#ffb4ab]/30 text-[#ffb4ab] text-[10px] font-bold tracking-wider uppercase">
                High Demand Surge
              </span>
            </div>

            <div className="flex flex-wrap items-baseline gap-4 md:gap-8">
              <div>
                <div className="text-xs text-[#869398] mb-1">Current Base Rate ({heroRoom.name})</div>
                <div className="text-2xl font-bold text-[#869398] line-through">
                  {formatMoney(heroRoom.basePrice)}
                </div>
              </div>
              <div className="flex items-center text-[#8B7CFF]">
                <ArrowRight className="w-6 h-6" />
              </div>
              <div>
                <div className="text-xs text-[#32D7FF] font-semibold mb-1 flex items-center gap-1">
                  <span>Optimized Rate</span>
                  <span className="text-[10px] px-1.5 py-0.2 rounded bg-[#32D7FF]/20 text-[#32D7FF]">
                    +{heroRoom.aiAdjustmentPercent}% AI Adj.
                  </span>
                </div>
                <div className="text-3xl md:text-4xl font-extrabold text-[#32D7FF] glow-text-cyan font-mono">
                  {formatMoney(heroRoom.recommendedPrice)}
                </div>
              </div>
            </div>

            <p className="text-xs md:text-sm text-[#bbc9ce] max-w-2xl leading-relaxed">
              Regional compression detected: <strong className="text-white">Nashik Tech Summit & Weekend Wine Harvest</strong> driving a 34% surge in search volume. Increasing rates by <strong className="text-[#61fbd8]">{formatMoney(heroRoom.recommendedPrice - heroRoom.basePrice)}</strong> is projected to capture <strong className="text-[#32D7FF]">+₹42,000</strong> in additional daily GOP with zero risk to occupancy targets.
            </p>
          </div>

          {/* Animated Equalizer Data Bars */}
          <div className="flex flex-col items-end gap-3 shrink-0">
            <div className="flex items-end gap-1.5 h-14 px-4 py-2 rounded-xl bg-black/40 border border-[#3c494d]/40">
              <div className="data-bar" />
              <div className="data-bar" />
              <div className="data-bar" />
              <div className="data-bar" />
              <div className="data-bar" />
              <div className="ml-2 text-xs font-mono text-[#32D7FF] flex flex-col justify-end">
                <span className="text-[10px] text-[#869398]">PACE</span>
                <span className="font-bold">+18%</span>
              </div>
            </div>

            <div className="flex gap-2.5">
              <button
                onClick={handleApplyHeroRate}
                className="btn-ai px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-[0_0_15px_rgba(139,124,255,0.4)] cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Apply Recommendation</span>
              </button>
              <button
                onClick={() => onOpenRoomAnalysis(heroRoom)}
                className="btn-ghost px-4 py-2 rounded-lg text-xs font-medium cursor-pointer"
              >
                View Elasticity
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 4 Core KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {/* KPI 1: Occupancy */}
        <div className="glass-panel rounded-2xl p-5 md:p-6 transition-all duration-300 hover:border-[#61fbd8]/40 group">
          <div className="flex justify-between items-start mb-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#bbc9ce]">
              Occupancy Rate
            </span>
            <div className="p-2 rounded-xl bg-[#61fbd8]/10 text-[#61fbd8]">
              <Building className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-2 mb-2">
            <span className="text-3xl md:text-4xl font-extrabold text-white">
              {kpis.occupancyRate}
            </span>
            <span className="text-xl text-[#869398] font-bold">%</span>
          </div>
          <div className="flex items-center gap-1 text-xs text-[#61fbd8] font-medium">
            <ArrowUpRight className="w-3.5 h-3.5" />
            <span>+{kpis.occupancyDeltaVsLastWeek}% vs last week</span>
          </div>
        </div>

        {/* KPI 2: Total Revenue */}
        <div className="glass-panel rounded-2xl p-5 md:p-6 transition-all duration-300 hover:border-[#32D7FF]/40 group">
          <div className="flex justify-between items-start mb-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#bbc9ce]">
              Total Revenue
            </span>
            <div className="p-2 rounded-xl bg-[#32D7FF]/10 text-[#32D7FF]">
              <DollarSign className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-1 mb-2">
            <span className="text-2xl md:text-3xl font-extrabold text-white font-mono">
              {formatMoney(kpis.totalRevenue)}
            </span>
          </div>
          <div className="flex items-center gap-1 text-xs text-[#61fbd8] font-medium">
            <ArrowUpRight className="w-3.5 h-3.5" />
            <span>+{kpis.revenueDeltaVsLastWeek}% vs last week</span>
          </div>
        </div>

        {/* KPI 3: Total Bookings */}
        <div className="glass-panel rounded-2xl p-5 md:p-6 transition-all duration-300 hover:border-[#8B7CFF]/40 group">
          <div className="flex justify-between items-start mb-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#bbc9ce]">
              Bookings Velocity
            </span>
            <div className="p-2 rounded-xl bg-[#8B7CFF]/10 text-[#8B7CFF]">
              <CalendarCheck className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-2 mb-2">
            <span className="text-3xl md:text-4xl font-extrabold text-white">
              {kpis.totalBookings}
            </span>
            <span className="text-xs text-[#869398]">res/day</span>
          </div>
          <div className="flex items-center gap-1 text-xs text-[#ffb4ab] font-medium">
            <ArrowDownRight className="w-3.5 h-3.5" />
            <span>{kpis.bookingsDeltaVsLastWeek}% vs peak pace</span>
          </div>
        </div>

        {/* KPI 4: ADR & RevPAR */}
        <div className="glass-panel rounded-2xl p-5 md:p-6 transition-all duration-300 hover:border-[#35d7ff]/40 group">
          <div className="flex justify-between items-start mb-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#bbc9ce]">
              ADR / RevPAR
            </span>
            <div className="p-2 rounded-xl bg-[#35d7ff]/10 text-[#35d7ff]">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-2 mb-1">
            <span className="text-2xl md:text-3xl font-extrabold text-white font-mono">
              {formatMoney(kpis.adr)}
            </span>
          </div>
          <div className="flex items-center justify-between text-xs text-[#bbc9ce]">
            <span>RevPAR: <strong className="text-white">{formatMoney(kpis.revpar)}</strong></span>
            <span className="text-[#61fbd8] font-bold">+{kpis.revparDeltaVsLastWeek}%</span>
          </div>
        </div>
      </div>

      {/* Interactive Revenue Trend Chart */}
      <div className="glass-panel rounded-2xl p-6 md:p-8">
        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-6 border-b border-[#3c494d]/30 pb-4">
          <div>
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Activity className="w-4 h-4 text-[#32D7FF]" />
              Revenue Performance & Pacing Telemetry
            </h3>
            <p className="text-xs text-[#bbc9ce] mt-0.5">
              Trailing performance benchmarked against forecast trajectory
            </p>
          </div>

          <div className="flex items-center gap-2 bg-[#0b0e16] p-1 rounded-xl border border-[#3c494d]/40">
            <button
              onClick={() => setChartRange('7D')}
              className={`px-3 py-1 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                chartRange === '7D'
                  ? 'bg-[#32D7FF] text-[#070A12] shadow-[0_0_10px_rgba(50,215,255,0.4)]'
                  : 'text-[#bbc9ce] hover:text-white'
              }`}
            >
              7-Day Trailing
            </button>
            <button
              onClick={() => setChartRange('30D')}
              className={`px-3 py-1 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                chartRange === '30D'
                  ? 'bg-[#32D7FF] text-[#070A12] shadow-[0_0_10px_rgba(50,215,255,0.4)]'
                  : 'text-[#bbc9ce] hover:text-white'
              }`}
            >
              30-Day Monthly
            </button>
          </div>
        </div>

        {/* SVG Visualization */}
        <div className="h-64 w-full relative">
          <svg className="overflow-visible w-full h-full" viewBox="0 0 800 200" preserveAspectRatio="none">
            <defs>
              <linearGradient id="revGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#32D7FF" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#32D7FF" stopOpacity="0.0" />
              </linearGradient>
              <filter id="glowEffect">
                <feGaussianBlur stdDeviation="3.5" result="coloredBlur" />
                <feMerge>
                  <feMergeNode in="coloredBlur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Grid Lines */}
            <line x1="0" y1="40" x2="800" y2="40" stroke="rgba(60, 73, 77, 0.25)" strokeDasharray="4,4" strokeWidth="1" />
            <line x1="0" y1="90" x2="800" y2="90" stroke="rgba(60, 73, 77, 0.25)" strokeDasharray="4,4" strokeWidth="1" />
            <line x1="0" y1="140" x2="800" y2="140" stroke="rgba(60, 73, 77, 0.25)" strokeDasharray="4,4" strokeWidth="1" />
            <line x1="0" y1="190" x2="800" y2="190" stroke="rgba(60, 73, 77, 0.4)" strokeWidth="1" />

            {/* Area Path */}
            <path
              d="M 0 160 Q 130 145 260 120 T 520 70 T 800 25 L 800 190 L 0 190 Z"
              fill="url(#revGrad)"
            />

            {/* Primary Glowing Line */}
            <path
              d="M 0 160 Q 130 145 260 120 T 520 70 T 800 25"
              fill="none"
              stroke="#32D7FF"
              strokeWidth="3.5"
              filter="url(#glowEffect)"
            />

            {/* Benchmark Secondary Line (Competitor Median) */}
            <path
              d="M 0 175 Q 130 160 260 145 T 520 110 T 800 80"
              fill="none"
              stroke="#8B7CFF"
              strokeWidth="2"
              strokeDasharray="5,5"
              opacity="0.75"
            />

            {/* Interactive Data Points */}
            <circle cx="260" cy="120" r="5" fill="#10131c" stroke="#32D7FF" strokeWidth="2.5" />
            <circle cx="520" cy="70" r="5" fill="#10131c" stroke="#32D7FF" strokeWidth="2.5" />
            <circle cx="800" cy="25" r="7" fill="#32D7FF" filter="url(#glowEffect)" />
          </svg>

          {/* X-Axis Labels */}
          <div className="flex justify-between text-xs text-[#869398] font-mono mt-3">
            {(chartRange === '7D' ? chartData7D : chartData30D).map((item, idx) => (
              <span key={idx} className="hover:text-[#32D7FF] cursor-pointer transition-colors">
                {item.day}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 mt-6 pt-4 border-t border-[#3c494d]/20 text-xs">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-1 bg-[#32D7FF] rounded-full" />
              <span className="text-[#bbc9ce]">Our RevPAR Trajectory</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-1 bg-[#8B7CFF] rounded-full" />
              <span className="text-[#bbc9ce]">Comp-Set Median</span>
            </div>
          </div>
          <span className="text-[#61fbd8] font-mono font-medium">
            Outperforming comp-set by +12.4% RevPAR
          </span>
        </div>
      </div>

      {/* Market Compression & Regional Outlook Card */}
      <div className="glass-panel rounded-2xl p-6 md:p-8 flex flex-col lg:flex-row items-center justify-between gap-6 border-l-4 border-l-[#32D7FF]">
        <div className="flex-1 space-y-2">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-[#32D7FF]/15 text-[#32D7FF] text-xs font-bold uppercase tracking-wider">
              Market Outlook: Nashik Cluster
            </span>
            <span className="text-xs text-[#869398]">Updated 10m ago</span>
          </div>
          <h4 className="text-lg font-bold text-white">
            Overall market compression detected for upcoming weekend
          </h4>
          <p className="text-xs md:text-sm text-[#bbc9ce] leading-relaxed max-w-3xl">
            Comp-set (Taj Gateway, Marriott, Grape County) shows widespread rate increases averaging <strong className="text-white">+8.5%</strong>. Recommended strategy: <strong className="text-[#61fbd8]">Aggressive yield management on remaining 16 rooms</strong> with 2-night minimum length of stay (MLOS).
          </p>
        </div>

        <div className="flex items-center gap-8 border-t lg:border-t-0 lg:border-l border-[#3c494d]/40 pt-4 lg:pt-0 lg:pl-8 w-full lg:w-auto justify-around lg:justify-start">
          <div>
            <div className="text-[11px] font-semibold text-[#869398] uppercase tracking-wider mb-1">
              Proj. RevPAR
            </div>
            <div className="text-2xl md:text-3xl font-extrabold text-[#32D7FF] font-mono">
              {formatMoney(kpis.projectedRevPar)}
            </div>
            <div className="text-xs text-[#61fbd8] font-bold mt-0.5 flex items-center gap-1">
              <ArrowUpRight className="w-3.5 h-3.5" /> +12% Lift
            </div>
          </div>

          <div>
            <div className="text-[11px] font-semibold text-[#869398] uppercase tracking-wider mb-1">
              Occ. Forecast
            </div>
            <div className="text-2xl md:text-3xl font-extrabold text-white font-mono">
              {kpis.occForecast}%
            </div>
            <div className="text-xs text-[#61fbd8] font-bold mt-0.5 flex items-center gap-1">
              <ArrowUpRight className="w-3.5 h-3.5" /> +4% Lift
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
