import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  Calendar, 
  Download, 
  CheckCircle, 
  Clock, 
  XCircle, 
  ArrowUpRight,
  ArrowLeft
} from 'lucide-react';
import { BookingRecord, HotelProperty } from '../types';

interface BookingsViewProps {
  bookings: BookingRecord[];
  activeHotel: HotelProperty;
  currency: 'INR' | 'USD';
  onBack?: () => void;
  onNavigate?: (tab: string) => void;
}

export const BookingsView: React.FC<BookingsViewProps> = ({
  bookings,
  activeHotel,
  currency,
  onBack,
  onNavigate,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [channelFilter, setChannelFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');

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

  const filteredBookings = bookings.filter((b) => {
    const matchesSearch =
      b.guestName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.bookingRef.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.roomTypeName.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesChannel = channelFilter === 'ALL' || b.channel === channelFilter;
    const matchesStatus = statusFilter === 'ALL' || b.status === statusFilter;

    return matchesSearch && matchesChannel && matchesStatus;
  });

  const totalFilteredRevenue = filteredBookings.reduce((sum, b) => sum + b.totalAmount, 0);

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
              Bookings Ledger & Channel Stream
            </h1>
            <p className="text-sm text-[#bbc9ce] mt-0.5">
              Audit reservations across Direct, OTAs, and Corporate contracts for {activeHotel.name}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="px-3.5 py-1.5 rounded-lg bg-[#181b24] border border-[#3c494d]/40 text-xs text-[#bbc9ce]">
            Filtered Value: <strong className="text-[#32D7FF] font-mono">{formatMoney(totalFilteredRevenue)}</strong>
          </div>
        </div>
      </div>

      {/* Search & Filtering Toolbar */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-stretch md:items-center">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#869398] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by Guest Name, Booking Ref (#REV-), or Room..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-[#181b24] border border-[#3c494d]/40 rounded-xl text-xs text-white focus:outline-none focus:border-[#32D7FF] transition-all"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <select
            value={channelFilter}
            onChange={(e) => setChannelFilter(e.target.value)}
            className="bg-[#181b24] border border-[#3c494d]/40 text-xs text-[#e0e2ee] rounded-xl px-3 py-2 focus:outline-none focus:border-[#32D7FF]"
          >
            <option value="ALL">All Channels</option>
            <option value="Direct Website">Direct Website (0% Comm.)</option>
            <option value="MakeMyTrip">MakeMyTrip</option>
            <option value="Booking.com">Booking.com</option>
            <option value="Agoda">Agoda</option>
            <option value="Corporate Direct">Corporate Direct</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-[#181b24] border border-[#3c494d]/40 text-xs text-[#e0e2ee] rounded-xl px-3 py-2 focus:outline-none focus:border-[#32D7FF]"
          >
            <option value="ALL">All Statuses</option>
            <option value="Confirmed">Confirmed</option>
            <option value="Checked-in">Checked-in</option>
            <option value="Cancelled">Cancelled</option>
          </select>
        </div>
      </div>

      {/* Bookings Table */}
      <div className="glass-panel rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-[#e0e2ee]">
            <thead className="bg-[#181b24] text-[#869398] uppercase font-mono border-b border-[#3c494d]/30">
              <tr>
                <th className="py-3.5 px-4 font-semibold">Ref ID</th>
                <th className="py-3.5 px-4 font-semibold">Guest</th>
                <th className="py-3.5 px-4 font-semibold">Room Type</th>
                <th className="py-3.5 px-4 font-semibold">Dates & Nights</th>
                <th className="py-3.5 px-4 font-semibold">Channel</th>
                <th className="py-3.5 px-4 font-semibold">Rate / Night</th>
                <th className="py-3.5 px-4 font-semibold">Total Revenue</th>
                <th className="py-3.5 px-4 font-semibold text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#3c494d]/20">
              {filteredBookings.map((booking) => {
                const isConfirmed = booking.status === 'Confirmed';
                const isCheckedIn = booking.status === 'Checked-in';

                return (
                  <tr key={booking.id} className="hover:bg-[#181b24]/40 transition-colors">
                    <td className="py-3.5 px-4 font-mono text-[#32D7FF] font-semibold">
                      {booking.bookingRef}
                    </td>
                    <td className="py-3.5 px-4 font-medium text-white">
                      <div>{booking.guestName}</div>
                      <span className="text-[10px] text-[#869398]">{booking.guestCohort}</span>
                    </td>
                    <td className="py-3.5 px-4">{booking.roomTypeName}</td>
                    <td className="py-3.5 px-4 font-mono text-[11px] text-[#bbc9ce]">
                      <div>{booking.checkIn} → {booking.checkOut}</div>
                      <span className="text-[#869398]">{booking.nights} night(s)</span>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="px-2 py-0.5 rounded bg-[#181b24] border border-[#3c494d]/30 text-[11px]">
                        {booking.channel}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 font-mono">{formatMoney(booking.ratePerNight)}</td>
                    <td className="py-3.5 px-4 font-mono font-bold text-white">
                      {formatMoney(booking.totalAmount)}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <span
                        className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                          isCheckedIn
                            ? 'bg-[#61fbd8]/15 text-[#61fbd8] border border-[#61fbd8]/30'
                            : isConfirmed
                            ? 'bg-[#32D7FF]/15 text-[#32D7FF] border border-[#32D7FF]/30'
                            : 'bg-[#ffb4ab]/15 text-[#ffb4ab]'
                        }`}
                      >
                        {booking.status}
                      </span>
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
