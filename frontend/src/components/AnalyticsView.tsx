import React, { useState } from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  ArrowLeft, 
  Calendar, 
  Layers, 
  PieChart, 
  ArrowUpRight, 
  Sparkles, 
  Building2,
  Download,
  Filter,
  DollarSign
} from 'lucide-react';
import { HotelProperty, RevenueKPIs } from '../types';

interface AnalyticsViewProps {
  onBack: () => void;
  activeHotel: HotelProperty;
  kpis: RevenueKPIs;
  currency: 'INR' | 'USD';
}

export const AnalyticsView: React.FC<AnalyticsViewProps> = ({
  onBack,
  activeHotel,
  kpis,
  currency,
}) => {
  const [timeRange, setTimeRange] = useState<'7D' | '14D' | '30D' | '90D'>('7D');
  const [activeMetric, setActiveMetric] = useState<'REVENUE' | 'OCCUPANCY' | 'ADR' | 'REVPAR'>('REVENUE');

  const formatPrice = (val: number) => {
    if (currency === 'USD') {
      return `$${Math.round(val * 0.012)}`;
    }
    return `₹${val.toLocaleString('en-IN')}`;
  };

  // 7-day revenue trend data
  const trendData = [
    { day: 'Mon', date: 'Oct 19', revenue: 142000, occupancy: 72, compOcc: 68, adr: 3900, revpar: 2808 },
    { day: 'Tue', date: 'Oct 20', revenue: 151000, occupancy: 76, compOcc: 70, adr: 4000, revpar: 3040 },
    { day: 'Wed', date: 'Oct 21', revenue: 138000, occupancy: 69, compOcc: 65, adr: 3950, revpar: 2725 },
    { day: 'Thu', date: 'Oct 22', revenue: 165000, occupancy: 80, compOcc: 74, adr: 4100, revpar: 3280 },
    { day: 'Fri', date: 'Oct 23', revenue: 198000, occupancy: 92, compOcc: 85, adr: 4450, revpar: 4094 },
    { day: 'Sat', date: 'Oct 24', revenue: 215000, occupancy: 96, compOcc: 88, adr: 4600, revpar: 4416 },
    { day: 'Sun', date: 'Oct 25', revenue: 184500, occupancy: 82, compOcc: 77, adr: 4250, revpar: 3485 },
  ];

  // Channel distribution
  const channelData = [
    { channel: 'Direct Hotel Website', percent: 38, revenue: 70110, color: '#32D7FF', gop: '98%' },
    { channel: 'MakeMyTrip (MMT)', percent: 26, revenue: 47970, color: '#8B7CFF', gop: '82%' },
    { channel: 'Corporate Direct Contracts', percent: 18, revenue: 33210, color: '#61FBD8', gop: '94%' },
    { channel: 'Booking.com', percent: 12, revenue: 22140, color: '#F59E0B', gop: '80%' },
    { channel: 'Agoda & Others', percent: 6, revenue: 11070, color: '#EC4899', gop: '78%' },
  ];

  const maxRevenue = Math.max(...trendData.map((d) => d.revenue));

  return (
    <div className="space-y-6 animate-fade-in max-w-7xl mx-auto pb-12">
      {/* Top Header with Back button */}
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
              <BarChart3 className="w-6 h-6 text-[#32D7FF]" />
              <span>Revenue & Demand Analytics</span>
            </h1>
            <p className="text-xs text-[#869398]">
              Comprehensive performance telemetry, comp-set benchmarking & channel profitability for {activeHotel.name}
            </p>
          </div>
        </div>

        {/* Time range switcher */}
        <div className="flex items-center gap-1.5 bg-[#10192e] border border-[#3c494d]/40 rounded-xl p-1 text-xs">
          {(['7D', '14D', '30D', '90D'] as const).map((range) => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={`px-3 py-1 rounded-lg font-semibold transition-all cursor-pointer ${
                timeRange === range
                  ? 'bg-[#32D7FF] text-[#070A12] shadow-sm'
                  : 'text-[#869398] hover:text-white'
              }`}
            >
              {range}
            </button>
          ))}
        </div>
      </div>

      {/* Top 4 KPI metric cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div 
          onClick={() => setActiveMetric('REVENUE')}
          className={`glass-panel rounded-2xl p-4 border cursor-pointer transition-all ${
            activeMetric === 'REVENUE' ? 'border-[#32D7FF] bg-[#121c2e]' : 'border-[#3c494d]/40 hover:border-[#32D7FF]/40'
          }`}
        >
          <div className="text-[10px] uppercase font-bold text-[#869398] flex items-center justify-between">
            <span>Period Gross Revenue</span>
            <span className="text-[#61FBD8] font-bold">+12.8%</span>
          </div>
          <div className="text-xl font-bold text-white font-mono mt-1">
            {formatPrice(kpis.totalRevenue)}
          </div>
          <div className="text-[11px] text-[#32D7FF] mt-1 flex items-center gap-1">
            <Sparkles className="w-3 h-3" />
            <span>AI Yield Lift: +14.2%</span>
          </div>
        </div>

        <div 
          onClick={() => setActiveMetric('OCCUPANCY')}
          className={`glass-panel rounded-2xl p-4 border cursor-pointer transition-all ${
            activeMetric === 'OCCUPANCY' ? 'border-[#61FBD8] bg-[#121c2e]' : 'border-[#3c494d]/40 hover:border-[#61FBD8]/40'
          }`}
        >
          <div className="text-[10px] uppercase font-bold text-[#869398] flex items-center justify-between">
            <span>Average Occupancy</span>
            <span className="text-[#61FBD8] font-bold">+{kpis.occupancyDeltaVsLastWeek}%</span>
          </div>
          <div className="text-xl font-bold text-[#61FBD8] font-mono mt-1">
            {kpis.occupancyRate}%
          </div>
          <div className="text-[11px] text-[#bbc9ce] mt-1">
            Comp-Set Average: 76%
          </div>
        </div>

        <div 
          onClick={() => setActiveMetric('ADR')}
          className={`glass-panel rounded-2xl p-4 border cursor-pointer transition-all ${
            activeMetric === 'ADR' ? 'border-[#8B7CFF] bg-[#121c2e]' : 'border-[#3c494d]/40 hover:border-[#8B7CFF]/40'
          }`}
        >
          <div className="text-[10px] uppercase font-bold text-[#869398] flex items-center justify-between">
            <span>Average Daily Rate (ADR)</span>
            <span className="text-[#61FBD8] font-bold">+{kpis.adrDeltaVsLastWeek}%</span>
          </div>
          <div className="text-xl font-bold text-white font-mono mt-1">
            {formatPrice(kpis.adr)}
          </div>
          <div className="text-[11px] text-[#c7bfff] mt-1">
            Rate Yield Index: 114
          </div>
        </div>

        <div 
          onClick={() => setActiveMetric('REVPAR')}
          className={`glass-panel rounded-2xl p-4 border cursor-pointer transition-all ${
            activeMetric === 'REVPAR' ? 'border-[#32D7FF] bg-[#121c2e]' : 'border-[#3c494d]/40 hover:border-[#32D7FF]/40'
          }`}
        >
          <div className="text-[10px] uppercase font-bold text-[#869398] flex items-center justify-between">
            <span>RevPAR Index</span>
            <span className="text-[#61FBD8] font-bold">+{kpis.revparDeltaVsLastWeek}%</span>
          </div>
          <div className="text-xl font-bold text-[#32D7FF] font-mono mt-1">
            {formatPrice(kpis.revpar)}
          </div>
          <div className="text-[11px] text-[#bbc9ce] mt-1">
            Projected: {formatPrice(kpis.projectedRevPar)}
          </div>
        </div>
      </div>

      {/* Main Interactive Charts Bento (2 columns) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Dynamic Performance Visualizer */}
        <div className="lg:col-span-2 glass-panel rounded-2xl p-6 border border-[#3c494d]/40 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-[#32D7FF]" />
                  <span>Revenue & Yield Trajectory ({timeRange})</span>
                </h3>
                <p className="text-xs text-[#869398] mt-0.5">
                  Daily revenue pacing compared against competitor market compression
                </p>
              </div>

              <div className="flex items-center gap-3 text-xs">
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded bg-[#32D7FF]" />
                  <span className="text-[#bbc9ce]">Gross Revenue</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded bg-[#8B7CFF]" />
                  <span className="text-[#bbc9ce]">Comp-Set Occupancy</span>
                </div>
              </div>
            </div>

            {/* SVG Visual Bar / Curve Chart */}
            <div className="h-64 flex items-end gap-3 md:gap-5 pt-8 pb-4 border-b border-[#3c494d]/30 relative">
              {/* Reference Grid lines */}
              <div className="absolute inset-0 flex flex-col justify-between pointer-events-none opacity-20">
                <div className="border-b border-dashed border-[#869398] w-full" />
                <div className="border-b border-dashed border-[#869398] w-full" />
                <div className="border-b border-dashed border-[#869398] w-full" />
              </div>

              {trendData.map((d, idx) => {
                const heightPercent = (d.revenue / maxRevenue) * 100;
                return (
                  <div key={idx} className="flex-1 flex flex-col items-center gap-2 group relative z-10 h-full justify-end">
                    {/* Tooltip on hover */}
                    <div className="absolute -top-12 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none bg-[#111827] border border-[#32D7FF]/40 rounded-lg px-2.5 py-1 text-[10px] text-white whitespace-nowrap shadow-xl z-20">
                      <div className="font-bold text-[#32D7FF]">{formatPrice(d.revenue)}</div>
                      <div className="text-[#869398]">Occ: {d.occupancy}% • ADR: {formatPrice(d.adr)}</div>
                    </div>

                    {/* Bar visualization */}
                    <div className="w-full max-w-[42px] bg-[#182133] rounded-t-lg overflow-hidden flex flex-col justify-end h-full">
                      <div
                        style={{ height: `${heightPercent}%` }}
                        className="w-full bg-gradient-to-t from-[#168FC2] to-[#32D7FF] group-hover:to-[#61FBD8] transition-all rounded-t-lg"
                      />
                    </div>

                    {/* Day label */}
                    <div className="text-[11px] font-medium text-[#bbc9ce] group-hover:text-[#32D7FF] transition-colors">
                      {d.day}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="pt-4 flex items-center justify-between text-xs text-[#869398]">
            <span>Peak Demand Recorded: <strong>Saturday (Oct 24)</strong> at 96% Occupancy</span>
            <span className="text-[#61FBD8] font-bold">100% Rate Parity Maintained</span>
          </div>
        </div>

        {/* Right Col: Booking Channel Profitability Mix */}
        <div className="glass-panel rounded-2xl p-6 border border-[#3c494d]/40 shadow-xl flex flex-col justify-between">
          <div>
            <h3 className="text-base font-bold text-white flex items-center gap-2 mb-1">
              <PieChart className="w-5 h-5 text-[#8B7CFF]" />
              <span>Channel Share & GOP</span>
            </h3>
            <p className="text-xs text-[#869398] mb-4">
              Net revenue margin contribution after OTA commissions
            </p>

            {/* Channels Breakdown Bars */}
            <div className="space-y-3.5">
              {channelData.map((c, i) => (
                <div key={i} className="text-xs">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-semibold text-white truncate max-w-[150px]">
                      {c.channel}
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-white">{c.percent}%</span>
                      <span className="text-[10px] text-[#61FBD8] font-mono">({c.gop} GOP)</span>
                    </div>
                  </div>
                  <div className="w-full h-2 bg-[#182133] rounded-full overflow-hidden">
                    <div
                      style={{ width: `${c.percent}%`, backgroundColor: c.color }}
                      className="h-full rounded-full transition-all duration-700"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* AI Strategy recommendation */}
          <div className="mt-6 p-3.5 rounded-xl bg-[#111827] border border-[#8B7CFF]/30">
            <div className="text-[11px] font-bold text-[#8B7CFF] flex items-center gap-1.5 mb-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Direct Booking Optimization</span>
            </div>
            <p className="text-[11px] text-[#bbc9ce] leading-relaxed">
              Shift +8% of MMT & Agoda traffic to direct website by offering complimentary vineyard tastings, boosting net margin by <strong>₹18,200/wk</strong>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
