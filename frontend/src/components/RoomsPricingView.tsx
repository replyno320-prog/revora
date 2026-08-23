import React, { useState } from 'react';
import { 
  CheckCircle, 
  Filter, 
  TrendingUp, 
  TrendingDown, 
  Minus, 
  Sparkles, 
  Info, 
  X, 
  BarChart2, 
  Layers, 
  AlertCircle,
  Building,
  Check,
  ArrowLeft
} from 'lucide-react';
import { RoomTypeData, HotelProperty } from '../types';

interface RoomsPricingViewProps {
  rooms: RoomTypeData[];
  activeHotel: HotelProperty;
  currency: 'INR' | 'USD';
  onApplyPrice: (roomId: string) => void;
  onApplyAllPrices: () => void;
  onOpenAnalysis: (room: RoomTypeData) => void;
  onBack?: () => void;
  onNavigate?: (tab: string) => void;
}

export const RoomsPricingView: React.FC<RoomsPricingViewProps> = ({
  rooms,
  activeHotel,
  currency,
  onApplyPrice,
  onApplyAllPrices,
  onOpenAnalysis,
  onBack,
  onNavigate,
}) => {
  const [selectedFilter, setSelectedFilter] = useState<'ALL' | 'BASE' | 'PREMIUM' | 'LUXURY'>('ALL');
  const [appliedRoomIds, setAppliedRoomIds] = useState<string[]>([]);
  const [showFilterModal, setShowFilterModal] = useState(false);

  const handleBack = () => {
    if (onBack) onBack();
    else if (onNavigate) onNavigate('dashboard');
  };

  const formatMoney = (amountInINR: number) => {
    return `₹${amountInINR.toLocaleString('en-IN')}`;
  };

  const handleApplySingle = (roomId: string) => {
    onApplyPrice(roomId);
    if (!appliedRoomIds.includes(roomId)) {
      setAppliedRoomIds([...appliedRoomIds, roomId]);
    }
  };

  const handleApplyAll = () => {
    onApplyAllPrices();
    setAppliedRoomIds(rooms.map((r) => r.id));
  };

  const filteredRooms = rooms.filter((r) => {
    if (selectedFilter === 'BASE') return r.name.toLowerCase().includes('standard') || r.category.includes('Base');
    if (selectedFilter === 'PREMIUM') return r.name.toLowerCase().includes('deluxe') || r.name.toLowerCase().includes('premium');
    if (selectedFilter === 'LUXURY') return r.name.toLowerCase().includes('suite') || r.category.includes('Luxury');
    return true;
  });

  return (
    <div className="space-y-8 animate-fade-in pb-12">
      {/* Header & Global Action Bar */}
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
              Rooms & Pricing
            </h1>
            <p className="text-sm text-[#bbc9ce] mt-0.5">
              Live AI-driven rate optimization for <span className="text-[#32D7FF] font-medium">{activeHotel.name}</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowFilterModal(!showFilterModal)}
            className={`btn-ghost px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-2 cursor-pointer ${
              selectedFilter !== 'ALL' ? 'border-[#32D7FF] text-[#32D7FF] bg-[#32D7FF]/10' : ''
            }`}
          >
            <Filter className="w-4 h-4" />
            <span>{selectedFilter === 'ALL' ? 'Filters' : `Filter: ${selectedFilter}`}</span>
          </button>

          <button
            onClick={handleApplyAll}
            className="btn-primary px-5 py-2 rounded-lg text-xs font-bold flex items-center gap-2 shadow-[0_0_15px_rgba(50,215,255,0.4)] cursor-pointer"
          >
            <CheckCircle className="w-4 h-4" />
            <span>Apply All AI Rates</span>
          </button>
        </div>
      </div>

      {/* Filter Chips Modal / Drawer */}
      {showFilterModal && (
        <div className="p-4 bg-[#111827] border border-[#3c494d]/40 rounded-xl flex flex-wrap items-center justify-between gap-3 animate-fade-in">
          <div className="flex items-center gap-2">
            <span className="text-xs text-[#869398] font-semibold uppercase">Category Filter:</span>
            <div className="flex gap-2">
              {(['ALL', 'BASE', 'PREMIUM', 'LUXURY'] as const).map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    setSelectedFilter(cat);
                    setShowFilterModal(false);
                  }}
                  className={`px-3 py-1 rounded-lg text-xs font-medium transition-all ${
                    selectedFilter === cat
                      ? 'bg-[#32D7FF] text-[#070A12] font-bold'
                      : 'bg-[#181b24] text-[#bbc9ce] hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
          <button
            onClick={() => setShowFilterModal(false)}
            className="text-xs text-[#869398] hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Bento Grid Layout for Room Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredRooms.map((room) => {
          const isApplied = appliedRoomIds.includes(room.id);
          const isSuiteOrVilla = room.category.includes('Luxury') || room.category.includes('Villa');

          return (
            <article
              key={room.id}
              className={`glass-panel rounded-2xl p-6 relative overflow-hidden flex flex-col h-full transition-all duration-300 ${
                room.strategyAlert
                  ? 'border-t border-[#8B7CFF]/50 shadow-[0_0_20px_rgba(139,124,255,0.15)]'
                  : ''
              }`}
            >
              {/* Optional AI Strategy Side Accent Bar */}
              {room.strategyAlert && (
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#8B7CFF] shadow-[0_0_10px_#8B7CFF]" />
              )}

              {/* Card Header */}
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h2 className="text-lg md:text-xl font-bold text-white tracking-tight">
                    {room.name}
                  </h2>
                  <div className="flex items-center gap-2 mt-1">
                    <p className="text-[11px] font-semibold text-[#869398] uppercase tracking-wider">
                      {room.category}
                    </p>
                    {room.strategyAlert && (
                      <span className="text-[10px] text-[#8B7CFF] font-bold flex items-center gap-1">
                        <Sparkles className="w-3 h-3" />
                        {room.strategyAlert}
                      </span>
                    )}
                  </div>
                </div>

                {/* Demand Badge */}
                <span
                  className={`text-[10px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1 uppercase tracking-wider ${
                    room.demandLevel === 'VERY HIGH' || room.demandLevel === 'HIGH'
                      ? 'bg-[#32D7FF]/15 text-[#32D7FF] border border-[#32D7FF]/30'
                      : 'bg-[#b2ebff]/10 text-[#b2ebff] border border-[#b2ebff]/20'
                  }`}
                >
                  <TrendingUp className="w-3 h-3" />
                  {room.demandLevel}
                </span>
              </div>

              {/* Price Display */}
              <div className="mb-6 flex-grow">
                <div className="flex items-baseline gap-3 mb-2">
                  <span className="text-3xl md:text-4xl font-extrabold text-[#32D7FF] font-mono glow-text-cyan">
                    {formatMoney(room.recommendedPrice)}
                  </span>
                  <span className="text-base text-[#869398] line-through font-medium">
                    {formatMoney(room.currentPrice)}
                  </span>
                  <span className="text-xs font-bold text-[#61fbd8] px-1.5 py-0.5 rounded bg-[#61fbd8]/10">
                    +{room.aiAdjustmentPercent}% AI Adj.
                  </span>
                </div>

                <p className="text-xs text-[#bbc9ce] leading-relaxed">
                  {room.driverReason}
                </p>

                {/* Inventory Telemetry Bar */}
                <div className="mt-4 pt-3 border-t border-[#3c494d]/20 text-[11px] flex justify-between text-[#869398]">
                  <span>Occ: <strong className="text-white">{room.occupancyPercent}%</strong> ({room.occupiedRooms}/{room.totalInventory})</span>
                  <span>Available: <strong className="text-[#61fbd8]">{room.availableRooms} rooms</strong></span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-2 gap-3 mt-auto">
                <button
                  onClick={() => onOpenAnalysis(room)}
                  className="btn-ghost text-xs font-semibold py-2.5 rounded-xl text-center cursor-pointer"
                >
                  View Analysis
                </button>

                <button
                  onClick={() => handleApplySingle(room.id)}
                  disabled={isApplied}
                  className={`text-xs font-bold py-2.5 rounded-xl flex items-center justify-center gap-1.5 cursor-pointer transition-all ${
                    isApplied
                      ? 'bg-[#61fbd8]/20 text-[#61fbd8] border border-[#61fbd8]/40'
                      : 'btn-primary'
                  }`}
                >
                  {isApplied ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Rate Live</span>
                    </>
                  ) : (
                    <span>Apply Price</span>
                  )}
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {/* Market Outlook Full-Width Card */}
      <article className="glass-panel rounded-2xl p-6 md:p-8 flex flex-col md:flex-row gap-6 items-center justify-between">
        <div className="flex-1">
          <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#61fbd8]" />
            Market Outlook & Strategy Synthesis
          </h3>
          <p className="text-xs md:text-sm text-[#bbc9ce] max-w-3xl leading-relaxed">
            Overall market compression detected for upcoming weekend. Comp-set shows widespread rate increases across upscale and vineyard categories. Recommended strategy: <strong className="text-[#32D7FF]">Aggressive yield management on remaining inventory</strong> with closed-to-arrival (CTA) controls on high-demand peak nights.
          </p>
        </div>

        <div className="flex gap-8 border-t md:border-t-0 md:border-l border-[#3c494d]/40 pt-4 md:pt-0 md:pl-8 w-full md:w-auto justify-around">
          <div>
            <p className="text-[11px] font-semibold text-[#869398] uppercase tracking-wider mb-1">
              Proj. RevPAR
            </p>
            <p className="text-2xl md:text-3xl font-extrabold text-[#32D7FF] font-mono">
              {formatMoney(4120)}
            </p>
            <p className="text-xs text-[#61fbd8] font-bold mt-0.5 flex items-center gap-1">
              <TrendingUp className="w-3 h-3" /> +12% Lift
            </p>
          </div>

          <div>
            <p className="text-[11px] font-semibold text-[#869398] uppercase tracking-wider mb-1">
              Occ. Forecast
            </p>
            <p className="text-2xl md:text-3xl font-extrabold text-white font-mono">
              92%
            </p>
            <p className="text-xs text-[#61fbd8] font-bold mt-0.5 flex items-center gap-1">
              <TrendingUp className="w-3 h-3" /> +4% Lift
            </p>
          </div>
        </div>
      </article>
    </div>
  );
};
