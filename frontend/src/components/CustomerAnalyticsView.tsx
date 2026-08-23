import React from 'react';
import { Users, Wine, Briefcase, Heart, Sparkles, TrendingUp, ArrowLeft } from 'lucide-react';
import { HotelProperty } from '../types';

interface CustomerAnalyticsViewProps {
  activeHotel: HotelProperty;
  currency: 'INR' | 'USD';
  onBack?: () => void;
  onNavigate?: (tab: string) => void;
}

export const CustomerAnalyticsView: React.FC<CustomerAnalyticsViewProps> = ({
  activeHotel,
  currency,
  onBack,
  onNavigate,
}) => {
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

  const cohorts = [
    {
      id: 'cohort-1',
      name: 'Wine & Agro Tourism Weekenders',
      icon: Wine,
      iconColor: 'text-[#8B7CFF]',
      shareOfRevenue: '44%',
      avgSpend: 14500,
      leadTimeDays: 14,
      repeatRate: '38%',
      preferredRooms: 'Deluxe King, Vineyard Villa',
      description: 'Affluent travelers from Mumbai and Pune seeking weekend vineyard tastings and luxury stays. High willingness to pay for package add-ons.',
    },
    {
      id: 'cohort-2',
      name: 'Corporate & Industrial Executives',
      icon: Briefcase,
      iconColor: 'text-[#32D7FF]',
      shareOfRevenue: '28%',
      avgSpend: 9200,
      leadTimeDays: 4,
      repeatRate: '64%',
      preferredRooms: 'Standard Room, Deluxe King',
      description: 'Mid-week travelers visiting MIDC Ambad & Satpur industrial manufacturing hubs. Consistent demand with high corporate direct rebooking.',
    },
    {
      id: 'cohort-3',
      name: 'Trimbak Pilgrimage & Spiritual Groups',
      icon: Heart,
      iconColor: 'text-[#61fbd8]',
      shareOfRevenue: '18%',
      avgSpend: 6800,
      leadTimeDays: 7,
      repeatRate: '22%',
      preferredRooms: 'Standard Room',
      description: 'Families and tour groups visiting Trimbakeshwar Jyotirlinga and Panchavati temple circuits. Price-sensitive with high weekend surge.',
    },
    {
      id: 'cohort-4',
      name: 'Destination Weddings & Private Gatherings',
      icon: Sparkles,
      iconColor: 'text-[#ffb4ab]',
      shareOfRevenue: '10%',
      avgSpend: 85000,
      leadTimeDays: 60,
      repeatRate: '12%',
      preferredRooms: 'Entire Villa Block & Suites',
      description: 'High-value multi-room bookings with full F&B catering and banqueting requirements. Requires long lead-time rate protections.',
    },
  ];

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
              Customer Cohorts & Guest Segmentation
            </h1>
            <p className="text-sm text-[#bbc9ce] mt-0.5">
              Behavioral travel patterns and Willingness-To-Pay (WTP) for {activeHotel.name}
            </p>
          </div>
        </div>
      </div>

      {/* Cohort Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {cohorts.map((cohort) => {
          const Icon = cohort.icon;
          return (
            <div key={cohort.id} className="glass-panel rounded-2xl p-6 flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`p-2.5 rounded-xl bg-[#181b24] border border-[#3c494d]/40 ${cohort.iconColor}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-white">{cohort.name}</h3>
                      <span className="text-[10px] uppercase font-mono text-[#869398]">
                        Revenue Contribution: <strong className="text-[#32D7FF]">{cohort.shareOfRevenue}</strong>
                      </span>
                    </div>
                  </div>
                </div>

                <p className="text-xs text-[#bbc9ce] leading-relaxed mb-6">
                  {cohort.description}
                </p>
              </div>

              <div className="grid grid-cols-3 gap-2 pt-4 border-t border-[#3c494d]/25 text-xs">
                <div>
                  <div className="text-[10px] text-[#869398] uppercase">Avg. Booking Value</div>
                  <div className="font-bold text-white font-mono mt-0.5">{formatMoney(cohort.avgSpend)}</div>
                </div>
                <div>
                  <div className="text-[10px] text-[#869398] uppercase">Avg Lead Time</div>
                  <div className="font-bold text-[#32D7FF] font-mono mt-0.5">{cohort.leadTimeDays} days</div>
                </div>
                <div>
                  <div className="text-[10px] text-[#869398] uppercase">Repeat Rate</div>
                  <div className="font-bold text-[#61fbd8] font-mono mt-0.5">{cohort.repeatRate}</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
