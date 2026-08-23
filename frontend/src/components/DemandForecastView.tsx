import React, { useState } from 'react';
import { 
  TrendingUp, 
  Calendar, 
  Zap, 
  Sparkles, 
  MapPin, 
  CheckCircle2, 
  Clock, 
  ArrowUpRight,
  Filter,
  ArrowLeft
} from 'lucide-react';
import { DemandForecastDay, HotelProperty } from '../types';

interface DemandForecastViewProps {
  forecast: DemandForecastDay[];
  activeHotel: HotelProperty;
  currency: 'INR' | 'USD';
  onApplyForecastRate?: (dayId: string) => void;
  onBack?: () => void;
  onNavigate?: (tab: string) => void;
}

export const DemandForecastView: React.FC<DemandForecastViewProps> = ({
  forecast,
  activeHotel,
  currency,
  onApplyForecastRate,
  onBack,
  onNavigate,
}) => {
  const [selectedDemandFilter, setSelectedDemandFilter] = useState<'ALL' | 'VERY HIGH' | 'HIGH' | 'MEDIUM'>('ALL');

  const handleBack = () => {
    if (onBack) onBack();
    else if (onNavigate) onNavigate('dashboard');
  };

  const formatMoney = (amountInINR: number) => {
    return `₹${amountInINR.toLocaleString('en-IN')}`;
  };

  const filteredForecast = forecast.filter((item) => {
    if (selectedDemandFilter === 'ALL') return true;
    if (selectedDemandFilter === 'MEDIUM') return item.demandLevel === 'MODERATE' || item.demandLevel === 'MEDIUM';
    return item.demandLevel === selectedDemandFilter;
  });

  return (
    <div className="space-y-8 animate-fade-in pb-12">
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
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-white">
              Demand Forecast
            </h1>
            <p className="text-sm text-[#bbc9ce] mt-0.5">
              7-Day predictive pricing intelligence & local event correlation for {activeHotel.name}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {(['ALL', 'VERY HIGH', 'HIGH', 'MEDIUM'] as const).map((filterVal) => (
            <button
              key={filterVal}
              onClick={() => setSelectedDemandFilter(filterVal)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                selectedDemandFilter === filterVal
                  ? 'bg-[#32D7FF] text-[#070A12] font-bold shadow-[0_0_10px_rgba(50,215,255,0.4)]'
                  : 'bg-[#181b24] text-[#bbc9ce] hover:text-white border border-[#3c494d]/30'
              }`}
            >
              {filterVal}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Daily Forecast Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredForecast.map((day) => {
          const isVeryHigh = day.demandLevel === 'VERY HIGH';
          const isHigh = day.demandLevel === 'HIGH';

          return (
            <div
              key={day.id}
              className={`glass-panel rounded-2xl p-6 relative overflow-hidden group hover:border-[#32D7FF]/40 transition-all duration-300 ${
                isVeryHigh
                  ? 'border-t-2 border-t-[#ffb4ab] shadow-[0_0_20px_rgba(255,180,171,0.1)]'
                  : isHigh
                  ? 'border-t-2 border-t-[#32D7FF]'
                  : 'border-t-2 border-t-[#8B7CFF]'
              }`}
            >
              {/* Card Header: Day & Demand Tag */}
              <div className="flex justify-between items-start mb-4">
                <div>
                  <p className="text-[11px] font-semibold text-[#869398] uppercase tracking-wider mb-1">
                    {day.dayName}
                  </p>
                  <h3 className="text-xl font-bold text-white font-mono">
                    {day.dateLabel}
                  </h3>
                </div>

                <div
                  className={`px-3 py-1 rounded-full text-[10px] font-bold tracking-wider flex items-center gap-1 uppercase ${
                    isVeryHigh
                      ? 'bg-[#ffb4ab]/15 border border-[#ffb4ab]/30 text-[#ffb4ab]'
                      : isHigh
                      ? 'bg-[#32D7FF]/15 border border-[#32D7FF]/30 text-[#32D7FF]'
                      : 'bg-[#8B7CFF]/15 border border-[#8B7CFF]/30 text-[#c7bfff]'
                  }`}
                >
                  <TrendingUp className="w-3 h-3" />
                  <span>{day.demandLevel}</span>
                </div>
              </div>

              {/* Recommended Price Display */}
              <div className="mb-4">
                <p className="text-[11px] font-semibold text-[#869398] mb-1">
                  Expected Target ADR
                </p>
                <div className="text-3xl md:text-4xl font-extrabold text-[#32D7FF] font-mono glow-text-cyan">
                  {formatMoney(day.recommendedPrice)}
                </div>
              </div>

              {/* Expected Daily Metrics */}
              <div className="grid grid-cols-2 gap-2 p-3 rounded-xl bg-[#0a0f1d] border border-[#3c494d]/40 mb-4 text-xs">
                <div>
                  <div className="text-[10px] text-[#869398] uppercase">Expected Occupancy</div>
                  <div className="text-sm font-bold text-[#61FBD8] font-mono mt-0.5">{day.currentOccupancy}%</div>
                </div>
                <div>
                  <div className="text-[10px] text-[#869398] uppercase">Expected Revenue</div>
                  <div className="text-sm font-bold text-white font-mono mt-0.5">
                    {formatMoney(Math.round(day.recommendedPrice * activeHotel.totalRooms * (day.currentOccupancy / 100)))}
                  </div>
                </div>
              </div>

              {/* Occupancy vs Predicted Demand Telemetry */}
              <div className="space-y-3 pt-3 border-t border-[#3c494d]/25 text-xs">
                <div>
                  <div className="flex justify-between text-[#bbc9ce] mb-1">
                    <span>Current Occupancy</span>
                    <span className="font-bold text-white font-mono">{day.currentOccupancy}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-[#181b24] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#61fbd8] rounded-full"
                      style={{ width: `${day.currentOccupancy}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[#bbc9ce] mb-1">
                    <span>Predicted Demand</span>
                    <span className="font-bold text-[#32D7FF] font-mono">{day.predictedDemand}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-[#181b24] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#32D7FF] rounded-full shadow-[0_0_8px_#32D7FF]"
                      style={{ width: `${day.predictedDemand}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Local Events & Confidence */}
              <div className="mt-5 pt-3 border-t border-[#3c494d]/25 space-y-2">
                <div className="text-[11px] text-[#bbc9ce] flex items-start gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#8B7CFF] shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-white">Drivers:</strong> {day.localEvents.join(', ')}
                  </span>
                </div>

                <div className="flex items-center justify-between text-[10px] text-[#869398]">
                  <span>AI Confidence: <strong className="text-[#61fbd8]">{day.confidenceScore}%</strong></span>
                  <span className="text-[#32D7FF] italic">{day.strategyNote}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
