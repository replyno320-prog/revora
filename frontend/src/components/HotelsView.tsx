import React, { useState } from 'react';
import { 
  Building2, 
  Search, 
  MapPin, 
  TrendingUp, 
  Sparkles, 
  CheckCircle2, 
  ArrowLeft, 
  BedDouble, 
  ArrowRight,
  Filter,
  ShieldCheck,
  Star,
  DollarSign,
  AlertTriangle,
  Zap
} from 'lucide-react';
import { HotelProperty } from '../types';

interface HotelsViewProps {
  hotels: HotelProperty[];
  activeHotel: HotelProperty;
  onSelectHotel: (hotel: HotelProperty) => void;
  onNavigate: (tab: string) => void;
  currency?: 'INR' | 'USD';
  onBack?: () => void;
}

type FilterType = 
  | 'ALL' 
  | 'BUDGET' 
  | 'MID_LEVEL' 
  | 'BUSINESS' 
  | 'PREMIUM' 
  | 'HIGH_OCC' 
  | 'LOW_OCC' 
  | 'HIGH_REV' 
  | 'NEEDS_ATTN';

export const HotelsView: React.FC<HotelsViewProps> = ({
  hotels,
  activeHotel,
  onSelectHotel,
  onNavigate,
  currency = 'INR',
  onBack,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<FilterType>('ALL');
  const [detailModalHotel, setDetailModalHotel] = useState<HotelProperty | null>(null);

  const filteredHotels = hotels.filter((h) => {
    const matchesSearch = 
      h.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      h.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      h.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
      h.cluster.toLowerCase().includes(searchQuery.toLowerCase());

    if (!matchesSearch) return false;

    if (selectedFilter === 'BUDGET') return h.type.toLowerCase().includes('budget');
    if (selectedFilter === 'MID_LEVEL') return h.type.toLowerCase().includes('mid-level') || h.type.toLowerCase().includes('mid-scale');
    if (selectedFilter === 'BUSINESS') return h.type.toLowerCase().includes('business');
    if (selectedFilter === 'PREMIUM') return h.type.toLowerCase().includes('premium') || h.type.toLowerCase().includes('resort');
    if (selectedFilter === 'HIGH_OCC') return h.occupancyRate >= 80;
    if (selectedFilter === 'LOW_OCC') return h.occupancyRate < 80;
    if (selectedFilter === 'HIGH_REV') return h.revenueMonthly >= 1000000;
    if (selectedFilter === 'NEEDS_ATTN') return h.pricingStatus.toLowerCase().includes('action') || h.demandScore < 80;

    return true;
  });

  const formatINR = (val: number) => {
    return `₹${val.toLocaleString('en-IN')}`;
  };

  const handleSwitchHotel = (hotel: HotelProperty) => {
    onSelectHotel(hotel);
    onNavigate('dashboard');
  };

  // If viewing details of a specific hotel
  if (detailModalHotel) {
    const isCurrentActive = detailModalHotel.id === activeHotel.id;
    const availableRooms = Math.max(1, Math.round(detailModalHotel.totalRooms * (1 - detailModalHotel.occupancyRate / 100)));

    return (
      <div className="space-y-6 animate-fade-in max-w-5xl mx-auto pb-12">
        {/* Navigation bar with Back to Hotels */}
        <div className="flex items-center justify-between">
          <button
            onClick={() => setDetailModalHotel(null)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#111827] border border-[#3c494d]/40 text-xs font-semibold text-[#32D7FF] hover:bg-[#32D7FF]/10 transition-all cursor-pointer shadow-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>← Back to Hotels</span>
          </button>

          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono uppercase bg-[#182133] text-[#32D7FF] px-2.5 py-1 rounded-md border border-[#32D7FF]/30 font-bold">
              DEMO DATA
            </span>
          </div>
        </div>

        {/* Hotel Details Card */}
        <div className="glass-panel rounded-2xl overflow-hidden border border-[#3c494d]/40 shadow-2xl">
          <div className="h-64 sm:h-80 w-full relative overflow-hidden bg-[#0a0f1d]">
            <img
              src={detailModalHotel.imageUrl || 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80'}
              alt={detailModalHotel.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#070A12] via-[#070A12]/40 to-transparent" />
            
            <div className="absolute bottom-6 left-6 right-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#32D7FF]/20 text-[#32D7FF] border border-[#32D7FF]/30 text-[11px] font-semibold">
                    {detailModalHotel.type}
                  </span>
                  <div className="flex items-center gap-1 bg-[#111827]/80 backdrop-blur px-2 py-0.5 rounded-full border border-[#f59e0b]/40 text-[#f59e0b] text-xs font-bold">
                    <Star className="w-3.5 h-3.5 fill-[#f59e0b]" />
                    <span>{detailModalHotel.rating} / 5.0</span>
                  </div>
                </div>
                <h1 className="text-2xl sm:text-4xl font-extrabold text-white">{detailModalHotel.name}</h1>
                <p className="text-xs sm:text-sm text-[#bbc9ce] flex items-center gap-1.5 mt-1">
                  <MapPin className="w-4 h-4 text-[#32D7FF] shrink-0" />
                  <span>{detailModalHotel.location}</span>
                </p>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => handleSwitchHotel(detailModalHotel)}
                  className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
                    isCurrentActive
                      ? 'bg-[#182133] text-[#61FBD8] border border-[#61FBD8]/40'
                      : 'btn-primary'
                  }`}
                >
                  {isCurrentActive ? (
                    <>
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Active Workspace Hotel</span>
                    </>
                  ) : (
                    <>
                      <Zap className="w-4 h-4" />
                      <span>Load into Dashboard</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          <div className="p-6 space-y-6">
            <p className="text-sm text-[#bbc9ce] leading-relaxed">
              {detailModalHotel.description}
            </p>

            {/* Key Metrics Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-[#3c494d]/30">
              <div className="p-4 rounded-xl bg-[#0e1424] border border-[#3c494d]/40">
                <div className="text-[11px] uppercase font-bold text-[#869398]">Occupancy Rate</div>
                <div className="text-2xl font-bold font-mono text-white mt-1">{detailModalHotel.occupancyRate}%</div>
                <div className="text-[11px] text-[#61FBD8] font-mono mt-0.5">Healthy Pacing</div>
              </div>
              <div className="p-4 rounded-xl bg-[#0e1424] border border-[#3c494d]/40">
                <div className="text-[11px] uppercase font-bold text-[#869398]">Average Daily Rate</div>
                <div className="text-2xl font-bold font-mono text-[#32D7FF] mt-1">{formatINR(detailModalHotel.adr)}</div>
                <div className="text-[11px] text-[#bbc9ce] font-mono mt-0.5">per room / night</div>
              </div>
              <div className="p-4 rounded-xl bg-[#0e1424] border border-[#3c494d]/40">
                <div className="text-[11px] uppercase font-bold text-[#869398]">RevPAR</div>
                <div className="text-2xl font-bold font-mono text-white mt-1">{formatINR(detailModalHotel.revpar)}</div>
                <div className="text-[11px] text-[#bbc9ce] font-mono mt-0.5">yield score</div>
              </div>
              <div className="p-4 rounded-xl bg-[#0e1424] border border-[#3c494d]/40">
                <div className="text-[11px] uppercase font-bold text-[#869398]">Monthly Revenue</div>
                <div className="text-2xl font-bold font-mono text-[#61FBD8] mt-1">{formatINR(detailModalHotel.revenueMonthly)}</div>
                <div className="text-[11px] text-[#61FBD8] font-mono mt-0.5">+14.2% AI Optimized</div>
              </div>
            </div>

            {/* Room Breakdown & Features */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-[#0a0f1d] border border-[#3c494d]/30">
                <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-3 flex items-center gap-2">
                  <BedDouble className="w-4 h-4 text-[#32D7FF]" />
                  <span>Room Inventory Telemetry</span>
                </h3>
                <div className="space-y-2 text-xs text-[#bbc9ce]">
                  <div className="flex justify-between">
                    <span>Total Capacity:</span>
                    <span className="font-mono text-white font-bold">{detailModalHotel.totalRooms} Rooms</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Available Tonight:</span>
                    <span className="font-mono text-[#61FBD8] font-bold">{availableRooms} Rooms</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Occupied Tonight:</span>
                    <span className="font-mono text-white">{detailModalHotel.totalRooms - availableRooms} Rooms</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Cluster Hub:</span>
                    <span className="font-mono text-[#bbc9ce]">{detailModalHotel.cluster}</span>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#0a0f1d] border border-[#3c494d]/30">
                <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-3 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#8B7CFF]" />
                  <span>AI Revenue Status</span>
                </h3>
                <div className="space-y-2 text-xs text-[#bbc9ce]">
                  <div className="flex justify-between">
                    <span>Demand Score:</span>
                    <span className="font-mono text-[#32D7FF] font-bold">{detailModalHotel.demandScore} / 100</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Demand Level:</span>
                    <span className="font-mono font-bold text-white uppercase">{detailModalHotel.demandLevel}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Pricing Engine Status:</span>
                    <span className="font-mono text-[#61FBD8]">{detailModalHotel.pricingStatus}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Pricing Currency:</span>
                    <span className="font-mono text-white font-bold">Indian Rupees (₹) ONLY</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in max-w-7xl mx-auto pb-12">
      {/* Top Bar with Back Button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              if (onBack) onBack();
              else onNavigate('dashboard');
            }}
            className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-[#111827] border border-[#3c494d]/40 text-xs font-semibold text-[#32D7FF] hover:bg-[#32D7FF]/10 transition-all cursor-pointer shadow-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Dashboard</span>
          </button>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
              <Building2 className="w-6 h-6 text-[#32D7FF]" />
              <span>Nashik Hotels Portfolio</span>
            </h1>
            <p className="text-xs text-[#869398]">
              Manage revenue optimization and dynamic rate recommendations for 10 premier Nashik hotels
            </p>
          </div>
        </div>

        {/* Demo Simulation Badge */}
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#10192e] border border-[#32D7FF]/30 text-xs text-[#32D7FF]">
          <Sparkles className="w-4 h-4 text-[#8B7CFF]" />
          <span className="font-semibold">{hotels.length} Nashik Hotels Active</span>
        </div>
      </div>

      {/* Search & Category Filter Toolbar */}
      <div className="glass-panel rounded-2xl p-4 border border-[#3c494d]/40 shadow-xl space-y-3">
        {/* Search Input */}
        <div className="relative w-full">
          <Search className="w-4 h-4 text-[#869398] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search hotels, locations or hotel metrics..."
            className="w-full pl-10 pr-4 py-2.5 bg-[#0e1320] border border-[#3c494d]/50 rounded-xl text-white placeholder-[#5d6b71] text-xs focus:outline-none focus:border-[#32D7FF] font-sans"
          />
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {[
            { id: 'ALL', label: 'All Hotels' },
            { id: 'BUDGET', label: 'Budget' },
            { id: 'MID_LEVEL', label: 'Mid-Level' },
            { id: 'BUSINESS', label: 'Business' },
            { id: 'PREMIUM', label: 'Premium' },
            { id: 'HIGH_OCC', label: 'High Occupancy' },
            { id: 'LOW_OCC', label: 'Low Occupancy' },
            { id: 'HIGH_REV', label: 'High Revenue' },
            { id: 'NEEDS_ATTN', label: 'Needs Attention' },
          ].map((f) => (
            <button
              key={f.id}
              onClick={() => setSelectedFilter(f.id as FilterType)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                selectedFilter === f.id
                  ? 'bg-[#32D7FF] text-[#070A12] shadow-[0_0_12px_rgba(50,215,255,0.4)]'
                  : 'bg-[#182133] text-[#bbc9ce] hover:text-white border border-[#3c494d]/30'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Hotel Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredHotels.map((hotel) => {
          const isActive = hotel.id === activeHotel.id;
          const availableRooms = Math.max(1, Math.round(hotel.totalRooms * (1 - hotel.occupancyRate / 100)));

          return (
            <div
              key={hotel.id}
              className={`glass-panel rounded-2xl overflow-hidden border transition-all flex flex-col justify-between relative group ${
                isActive 
                  ? 'border-[#32D7FF] shadow-[0_0_30px_rgba(50,215,255,0.2)] bg-[#0d162a]' 
                  : 'border-[#3c494d]/35 hover:border-[#32D7FF]/50'
              }`}
            >
              <div>
                {/* Hotel Image with Badges */}
                <div className="h-44 w-full relative overflow-hidden bg-[#080d19]">
                  <img
                    src={hotel.imageUrl || 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80'}
                    alt={hotel.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070A12] via-transparent to-black/40" />

                  {/* Badges Overlay */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                    <span className="text-[10px] font-mono uppercase bg-[#070A12]/80 backdrop-blur px-2.5 py-0.5 rounded-full border border-[#32D7FF]/40 text-[#32D7FF] font-bold">
                      DEMO DATA
                    </span>
                    <div className="flex items-center gap-1 bg-[#070A12]/80 backdrop-blur px-2 py-0.5 rounded-full border border-[#f59e0b]/40 text-[#f59e0b] text-[11px] font-bold">
                      <Star className="w-3 h-3 fill-[#f59e0b]" />
                      <span>{hotel.rating}</span>
                    </div>
                  </div>

                  {/* Category & Status */}
                  <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between">
                    <span className="px-2 py-0.5 rounded-md bg-[#111827]/90 backdrop-blur text-white text-[10px] font-medium border border-white/10">
                      {hotel.type}
                    </span>
                    <span className="text-[10px] font-mono text-[#61FBD8] bg-[#070A12]/80 px-2 py-0.5 rounded">
                      {hotel.totalRooms} Rooms ({availableRooms} Free)
                    </span>
                  </div>
                </div>

                {/* Hotel Content */}
                <div className="p-5 space-y-4">
                  <div>
                    <h3 className="text-base font-bold text-white group-hover:text-[#32D7FF] transition-colors line-clamp-1">
                      {hotel.name}
                    </h3>
                    <p className="text-xs text-[#869398] flex items-center gap-1 mt-1 line-clamp-1">
                      <MapPin className="w-3.5 h-3.5 text-[#32D7FF] shrink-0" />
                      <span>{hotel.location}</span>
                    </p>
                  </div>

                  {/* Key Metrics in INR */}
                  <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[#3c494d]/25 text-xs">
                    <div className="p-2 rounded-lg bg-[#0e1424]">
                      <div className="text-[10px] text-[#869398] uppercase font-bold">Occupancy</div>
                      <div className="text-sm font-bold font-mono text-white mt-0.5">{hotel.occupancyRate}%</div>
                    </div>
                    <div className="p-2 rounded-lg bg-[#0e1424]">
                      <div className="text-[10px] text-[#869398] uppercase font-bold">ADR</div>
                      <div className="text-sm font-bold font-mono text-[#32D7FF] mt-0.5">{formatINR(hotel.adr)}</div>
                    </div>
                    <div className="p-2 rounded-lg bg-[#0e1424]">
                      <div className="text-[10px] text-[#869398] uppercase font-bold">RevPAR</div>
                      <div className="text-sm font-bold font-mono text-white mt-0.5">{formatINR(hotel.revpar)}</div>
                    </div>
                    <div className="p-2 rounded-lg bg-[#0e1424]">
                      <div className="text-[10px] text-[#869398] uppercase font-bold">Monthly Rev</div>
                      <div className="text-sm font-bold font-mono text-[#61FBD8] mt-0.5">{formatINR(hotel.revenueMonthly)}</div>
                    </div>
                  </div>

                  {/* Trend Indicator */}
                  <div className="flex items-center justify-between text-[11px] text-[#869398] pt-1">
                    <span className="flex items-center gap-1 text-[#61FBD8]">
                      <TrendingUp className="w-3.5 h-3.5" />
                      <span>+12.4% vs last month</span>
                    </span>
                    <span className="text-[10px] font-mono text-[#bbc9ce]">{hotel.cluster}</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="p-5 pt-0 grid grid-cols-2 gap-2">
                <button
                  onClick={() => setDetailModalHotel(hotel)}
                  className="py-2 px-3 rounded-xl bg-[#182133] hover:bg-[#222e47] text-white text-xs font-semibold transition-colors text-center cursor-pointer border border-[#3c494d]/40"
                >
                  View Details
                </button>
                <button
                  onClick={() => handleSwitchHotel(hotel)}
                  className={`py-2 px-3 rounded-xl text-xs font-bold transition-all text-center cursor-pointer flex items-center justify-center gap-1 ${
                    isActive 
                      ? 'bg-[#32D7FF]/20 text-[#32D7FF] border border-[#32D7FF]/50' 
                      : 'btn-primary'
                  }`}
                >
                  {isActive ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Active</span>
                    </>
                  ) : (
                    <span>Select Hotel</span>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {filteredHotels.length === 0 && (
        <div className="text-center py-16 glass-panel rounded-2xl border border-[#3c494d]/30">
          <Building2 className="w-12 h-12 text-[#869398] mx-auto mb-3 opacity-50" />
          <h3 className="text-base font-bold text-white">No Hotels Found</h3>
          <p className="text-xs text-[#869398] mt-1">Try adjusting your search query or filter category.</p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedFilter('ALL');
            }}
            className="mt-4 px-4 py-2 rounded-xl bg-[#182133] text-[#32D7FF] text-xs font-semibold cursor-pointer"
          >
            Clear Filters
          </button>
        </div>
      )}
    </div>
  );
};
