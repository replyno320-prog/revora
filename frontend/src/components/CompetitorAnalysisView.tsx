import React, { useState } from 'react';
import { 
  Radio, 
  AlertTriangle, 
  ShieldAlert, 
  CheckCircle, 
  TrendingUp, 
  Building2, 
  ExternalLink,
  Info,
  ArrowLeft
} from 'lucide-react';
import { CompetitorProperty, HotelProperty } from '../types';

interface CompetitorAnalysisViewProps {
  competitors: CompetitorProperty[];
  activeHotel: HotelProperty;
  currency: 'INR' | 'USD';
  onBack?: () => void;
  onNavigate?: (tab: string) => void;
}

export const CompetitorAnalysisView: React.FC<CompetitorAnalysisViewProps> = ({
  competitors,
  activeHotel,
  currency,
  onBack,
  onNavigate,
}) => {
  const [disputedIds, setDisputedIds] = useState<string[]>([]);

  const handleBack = () => {
    if (onBack) onBack();
    else if (onNavigate) onNavigate('dashboard');
  };

  const formatMoney = (amountInINR: number) => {
    if (currency === 'USD') {
      const usdVal = Math.round(amountInINR * activeHotel.exchangeRateToUSD);
      return `$${usdVal.toLocaleString()}`;
    }
    return `₹${amountInINR.toLocaleString('en-IN')}`;
  };

  const handleDispute = (compId: string) => {
    setDisputedIds([...disputedIds, compId]);
  };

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
            <div className="flex items-center gap-2">
              <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-white">
                Market Pulse & Comp-Set Intelligence
              </h1>
              <span className="px-2.5 py-0.5 rounded-full bg-[#32D7FF]/10 text-[#32D7FF] text-xs font-semibold border border-[#32D7FF]/30">
                4 Competitors Monitored
              </span>
            </div>
            <p className="text-sm text-[#bbc9ce] mt-0.5">
              Real-time OTA price scraping & rate parity radar for {activeHotel.name}
            </p>
          </div>
        </div>
      </div>

      {/* Hospitality Performance Indices (MPI, ARI, RGI) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-panel rounded-2xl p-5 border-l-4 border-l-[#32D7FF]">
          <div className="text-[11px] font-semibold text-[#869398] uppercase tracking-wider mb-1">
            MPI (Market Penetration Index)
          </div>
          <div className="flex items-baseline gap-2 mb-1">
            <span className="text-3xl font-extrabold text-white">108.4</span>
            <span className="text-xs text-[#61fbd8] font-bold">+8.4% above fair share</span>
          </div>
          <p className="text-xs text-[#bbc9ce]">
            Your occupancy rate exceeds the cluster average by 8.4 points.
          </p>
        </div>

        <div className="glass-panel rounded-2xl p-5 border-l-4 border-l-[#8B7CFF]">
          <div className="text-[11px] font-semibold text-[#869398] uppercase tracking-wider mb-1">
            ARI (Average Rate Index)
          </div>
          <div className="flex items-baseline gap-2 mb-1">
            <span className="text-3xl font-extrabold text-white">104.2</span>
            <span className="text-xs text-[#61fbd8] font-bold">+4.2% rate premium</span>
          </div>
          <p className="text-xs text-[#bbc9ce]">
            Your ADR holds a healthy premium without compromising booking volume.
          </p>
        </div>

        <div className="glass-panel rounded-2xl p-5 border-l-4 border-l-[#61fbd8]">
          <div className="text-[11px] font-semibold text-[#869398] uppercase tracking-wider mb-1">
            RGI (Revenue Generation Index)
          </div>
          <div className="flex items-baseline gap-2 mb-1">
            <span className="text-3xl font-extrabold text-white">112.9</span>
            <span className="text-xs text-[#61fbd8] font-bold">+12.9% RevPAR leader</span>
          </div>
          <p className="text-xs text-[#bbc9ce]">
            Combining superior occupancy and rate yields top-quartile performance.
          </p>
        </div>
      </div>

      {/* Competitor Price Comparison Matrix */}
      <div className="glass-panel rounded-2xl p-6 md:p-8 overflow-hidden">
        <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
          <Building2 className="w-5 h-5 text-[#32D7FF]" />
          Comp-Set Pricing Benchmark
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-[#e0e2ee]">
            <thead className="bg-[#181b24] text-[#869398] uppercase font-mono border-b border-[#3c494d]/30">
              <tr>
                <th className="py-3.5 px-4 font-semibold">Property</th>
                <th className="py-3.5 px-4 font-semibold">Standard Rate</th>
                <th className="py-3.5 px-4 font-semibold">Deluxe Rate</th>
                <th className="py-3.5 px-4 font-semibold">Suite Rate</th>
                <th className="py-3.5 px-4 font-semibold">Est. Occ %</th>
                <th className="py-3.5 px-4 font-semibold">Rate Parity Status</th>
                <th className="py-3.5 px-4 font-semibold text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#3c494d]/20">
              {/* Grand Revora (Our Property) */}
              <tr className="bg-[#32D7FF]/10 font-medium">
                <td className="py-4 px-4 flex items-center gap-2 text-[#32D7FF] font-bold">
                  <span className="w-2 h-2 rounded-full bg-[#32D7FF] shadow-[0_0_6px_#32D7FF]" />
                  {activeHotel.name} (Our Hotel)
                </td>
                <td className="py-4 px-4 font-mono font-bold text-white">{formatMoney(4050)}</td>
                <td className="py-4 px-4 font-mono font-bold text-white">{formatMoney(6260)}</td>
                <td className="py-4 px-4 font-mono font-bold text-white">{formatMoney(11050)}</td>
                <td className="py-4 px-4 font-mono text-[#61fbd8] font-bold">82%</td>
                <td className="py-4 px-4">
                  <span className="px-2.5 py-1 rounded-full bg-[#61fbd8]/15 text-[#61fbd8] text-[10px] font-bold">
                    100% In Parity
                  </span>
                </td>
                <td className="py-4 px-4 text-right text-[10px] text-[#869398]">Target Benchmark</td>
              </tr>

              {/* Comp-Set Row Items */}
              {competitors.map((comp) => {
                const isDisputed = disputedIds.includes(comp.id);

                return (
                  <tr key={comp.id} className="hover:bg-[#181b24]/40 transition-colors">
                    <td className="py-4 px-4 font-medium text-white">
                      <div>{comp.name}</div>
                      <span className="text-[10px] text-[#869398]">{comp.distanceKm} km away • {comp.category}</span>
                    </td>
                    <td className="py-4 px-4 font-mono">{formatMoney(comp.standardRate)}</td>
                    <td className="py-4 px-4 font-mono">{formatMoney(comp.deluxeRate)}</td>
                    <td className="py-4 px-4 font-mono">{formatMoney(comp.suiteRate)}</td>
                    <td className="py-4 px-4 font-mono text-[#bbc9ce]">{comp.estimatedOccupancy}%</td>
                    <td className="py-4 px-4">
                      {comp.parityViolation ? (
                        <span className="px-2.5 py-1 rounded-full bg-[#ffb4ab]/15 text-[#ffb4ab] border border-[#ffb4ab]/30 text-[10px] font-bold flex items-center gap-1 w-fit">
                          <AlertTriangle className="w-3 h-3" />
                          Violation on {comp.parityViolation.channel} (-{formatMoney(comp.parityViolation.difference)})
                        </span>
                      ) : (
                        <span className="px-2.5 py-1 rounded-full bg-[#61fbd8]/10 text-[#61fbd8] text-[10px] font-bold">
                          Parity Healthy
                        </span>
                      )}
                    </td>
                    <td className="py-4 px-4 text-right">
                      {comp.parityViolation && !isDisputed ? (
                        <button
                          onClick={() => handleDispute(comp.id)}
                          className="px-2.5 py-1 rounded-lg bg-[#ffb4ab]/15 text-[#ffb4ab] border border-[#ffb4ab]/30 hover:bg-[#ffb4ab]/25 transition-colors cursor-pointer text-[10px] font-bold"
                        >
                          Dispute OTA
                        </button>
                      ) : isDisputed ? (
                        <span className="text-[10px] text-[#61fbd8] font-bold">Dispute Filed</span>
                      ) : (
                        <span className="text-[10px] text-[#869398]">Monitored</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
