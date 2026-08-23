import React, { useState } from 'react';
import { 
  Download, 
  Printer, 
  FileSpreadsheet, 
  Calendar, 
  TrendingUp, 
  DollarSign, 
  Building2, 
  CheckCircle,
  FileText
} from 'lucide-react';
import { RevenueKPIs, RoomTypeData, HotelProperty } from '../types';
import { ArrowLeft } from 'lucide-react';

interface ReportsViewProps {
  kpis: RevenueKPIs;
  rooms: RoomTypeData[];
  activeHotel: HotelProperty;
  currency: 'INR' | 'USD';
  onBack?: () => void;
  onNavigate?: (tab: string) => void;
}

export const ReportsView: React.FC<ReportsViewProps> = ({
  kpis,
  rooms,
  activeHotel,
  currency,
  onBack,
  onNavigate,
}) => {
  const [reportType, setReportType] = useState<'REVPAR_SUMMARY' | 'ROOM_YIELD' | 'COMP_BENCHMARK'>('REVPAR_SUMMARY');
  const [datePreset, setDatePreset] = useState<'THIS_WEEK' | 'THIS_MONTH' | 'LAST_30_DAYS'>('THIS_WEEK');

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

  const handleDownloadCSV = () => {
    const csvContent = [
      ['Metric', 'Current Value', 'Target', 'YoY Delta'],
      ['Total Revenue', formatMoney(kpis.totalRevenue), formatMoney(kpis.totalRevenue * 1.15), `+${kpis.revenueDeltaVsLastWeek}%`],
      ['Occupancy Rate', `${kpis.occupancyRate}%`, '85%', `+${kpis.occupancyDeltaVsLastWeek}%`],
      ['ADR', formatMoney(kpis.adr), formatMoney(kpis.adr * 1.1), `+${kpis.revparDeltaVsLastWeek}%`],
      ['RevPAR', formatMoney(kpis.revpar), formatMoney(kpis.projectedRevPar), `+${kpis.revparDeltaVsLastWeek}%`],
    ]
      .map((row) => row.join(','))
      .join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `REVORA_Revenue_Report_${activeHotel.id}_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handlePrint = () => {
    window.print();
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
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-white">
              Reports & Financial Compliance
            </h1>
            <p className="text-sm text-[#bbc9ce] mt-0.5">
              Exportable RevPAR summaries, room yield performance, and comp-set benchmarks for {activeHotel?.name}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleDownloadCSV}
            className="btn-ghost px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-2 cursor-pointer"
          >
            <FileSpreadsheet className="w-4 h-4 text-[#61fbd8]" />
            <span>Download CSV</span>
          </button>
          <button
            onClick={handlePrint}
            className="btn-primary px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-2 shadow-[0_0_15px_rgba(50,215,255,0.4)] cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>Print Report</span>
          </button>
        </div>
      </div>

      {/* Control Bar: Report Selection */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 bg-[#111827] border border-[#3c494d]/40 rounded-2xl">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setReportType('REVPAR_SUMMARY')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              reportType === 'REVPAR_SUMMARY'
                ? 'bg-[#32D7FF] text-[#070A12]'
                : 'bg-[#181b24] text-[#bbc9ce] hover:text-white'
            }`}
          >
            Revenue & RevPAR Summary
          </button>
          <button
            onClick={() => setReportType('ROOM_YIELD')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              reportType === 'ROOM_YIELD'
                ? 'bg-[#32D7FF] text-[#070A12]'
                : 'bg-[#181b24] text-[#bbc9ce] hover:text-white'
            }`}
          >
            Room Category Yield
          </button>
          <button
            onClick={() => setReportType('COMP_BENCHMARK')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              reportType === 'COMP_BENCHMARK'
                ? 'bg-[#32D7FF] text-[#070A12]'
                : 'bg-[#181b24] text-[#bbc9ce] hover:text-white'
            }`}
          >
            Comp-Set Index Report
          </button>
        </div>

        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-[#869398]" />
          <select
            value={datePreset}
            onChange={(e) => setDatePreset(e.target.value as any)}
            className="bg-[#181b24] border border-[#3c494d]/40 text-xs text-white rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-[#32D7FF]"
          >
            <option value="THIS_WEEK">This Week (Trailing 7D)</option>
            <option value="THIS_MONTH">This Month (October 2026)</option>
            <option value="LAST_30_DAYS">Last 30 Days</option>
          </select>
        </div>
      </div>

      {/* Report Document Presentation Card */}
      <div className="glass-panel rounded-2xl p-6 md:p-8 space-y-6">
        <div className="flex justify-between items-start border-b border-[#3c494d]/30 pb-4">
          <div>
            <div className="text-xs uppercase font-mono text-[#32D7FF] font-bold">REVORA OFFICIAL AUDIT REPORT</div>
            <h2 className="text-xl font-bold text-white mt-1">{activeHotel.name}</h2>
            <p className="text-xs text-[#869398]">{activeHotel.cluster} • Period: {datePreset.replace('_', ' ')}</p>
          </div>
          <div className="text-right text-xs text-[#869398]">
            <div>Generated: {new Date().toLocaleDateString()}</div>
            <div className="text-[#61fbd8] font-bold">Status: Certified Complete</div>
          </div>
        </div>

        {/* Data Table within Report */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-[#e0e2ee]">
            <thead className="bg-[#181b24] text-[#869398] uppercase font-mono border-b border-[#3c494d]/30">
              <tr>
                <th className="py-3 px-4">Metric / Dimension</th>
                <th className="py-3 px-4">Actual (Current)</th>
                <th className="py-3 px-4">AI Recommended Baseline</th>
                <th className="py-3 px-4">Variance / Delta</th>
                <th className="py-3 px-4 text-right">Contribution %</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#3c494d]/20">
              <tr>
                <td className="py-3.5 px-4 font-semibold text-white">Gross Room Revenue</td>
                <td className="py-3.5 px-4 font-mono">{formatMoney(kpis.totalRevenue)}</td>
                <td className="py-3.5 px-4 font-mono">{formatMoney(kpis.totalRevenue * 1.14)}</td>
                <td className="py-3.5 px-4 text-[#61fbd8] font-bold">+{kpis.revenueDeltaVsLastWeek}%</td>
                <td className="py-3.5 px-4 text-right font-mono">100%</td>
              </tr>
              <tr>
                <td className="py-3.5 px-4 font-semibold text-white">Occupancy Percentage</td>
                <td className="py-3.5 px-4 font-mono">{kpis.occupancyRate}%</td>
                <td className="py-3.5 px-4 font-mono">85.0%</td>
                <td className="py-3.5 px-4 text-[#61fbd8] font-bold">+{kpis.occupancyDeltaVsLastWeek}%</td>
                <td className="py-3.5 px-4 text-right font-mono">—</td>
              </tr>
              <tr>
                <td className="py-3.5 px-4 font-semibold text-white">Average Daily Rate (ADR)</td>
                <td className="py-3.5 px-4 font-mono">{formatMoney(kpis.adr)}</td>
                <td className="py-3.5 px-4 font-mono">{formatMoney(kpis.adr * 1.08)}</td>
                <td className="py-3.5 px-4 text-[#61fbd8] font-bold">+{kpis.revparDeltaVsLastWeek}%</td>
                <td className="py-3.5 px-4 text-right font-mono">—</td>
              </tr>
              <tr>
                <td className="py-3.5 px-4 font-semibold text-white">RevPAR (Revenue per Available Room)</td>
                <td className="py-3.5 px-4 font-mono font-bold text-[#32D7FF]">{formatMoney(kpis.revpar)}</td>
                <td className="py-3.5 px-4 font-mono">{formatMoney(kpis.projectedRevPar)}</td>
                <td className="py-3.5 px-4 text-[#61fbd8] font-bold">+{kpis.revparDeltaVsLastWeek}%</td>
                <td className="py-3.5 px-4 text-right font-mono">—</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Executive Sign-off */}
        <div className="pt-4 border-t border-[#3c494d]/30 flex justify-between items-center text-xs text-[#869398]">
          <span>REVORA SaaS Revenue Optimization Platform v1.0.0</span>
          <span className="text-[#32D7FF] font-semibold">Audit Key: REV-OCT-2026-NASHIK</span>
        </div>
      </div>
    </div>
  );
};
