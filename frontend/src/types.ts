export type UserRole = 'owner' | 'revenue_manager' | 'hotel_manager' | 'admin';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  hotelId: string;
  hotelName: string;
  avatarUrl?: string;
  provider?: 'google' | 'corporate' | 'demo';
  isDemo?: boolean;
  loginTime?: string;
}

export interface HotelProperty {
  id: string;
  name: string;
  location: string;
  cluster: string; // e.g. "Nashik Hospitality Cluster"
  type: 'Budget' | 'Mid-Level' | 'Business' | 'Premium' | 'Mid-Scale Highway Lodging' | 'Garden & Banquet Hotel' | 'Vineyard & Luxury Resort' | 'Boutique Business Hotel' | 'Heritage Pilgrimage Hotel' | string;
  totalRooms: number;
  occupancyRate: number; // Demo Occupancy
  adr: number; // Demo ADR
  revpar: number; // Demo RevPAR
  revenueMonthly: number; // Demo Revenue
  demandScore: number; // 0-100 (e.g. 92)
  demandLevel: 'VERY HIGH' | 'HIGH' | 'MODERATE' | 'LOW';
  pricingStatus: 'Optimal (AI Active)' | 'Action Recommended' | 'Under-Priced' | 'Parity Alert';
  rating: number;
  imageUrl?: string;
  currency: 'INR' | 'USD';
  currencySymbol: '₹' | '$';
  exchangeRateToUSD: number;
  description: string;
}

export interface RevenueKPIs {
  occupancyRate: number; // e.g. 82%
  occupancyDeltaVsLastWeek: number; // +4.2%
  totalRevenue: number; // in active currency e.g. ₹1,84,500
  revenueDeltaVsLastWeek: number; // +12.8%
  totalBookings: number; // 47
  bookingsDeltaVsLastWeek: number; // -2%
  adr: number; // Average Daily Rate e.g. ₹4,250
  adrDeltaVsLastWeek: number; // +8.4%
  revpar: number; // Revenue Per Available Room e.g. ₹3,485
  revparDeltaVsLastWeek: number; // +12.1%
  projectedRevPar: number; // ₹4,120
  occForecast: number; // 92%
  marketCompression: 'High' | 'Moderate' | 'Low';
  compressionDetails: string;
}

export interface RoomTypeData {
  id: string;
  name: string;
  category: string; // "Base Inventory", "Premium Inventory", "Luxury Suite", "Villa"
  basePrice: number;
  currentPrice: number;
  recommendedPrice: number;
  aiAdjustmentPercent: number;
  demandLevel: 'VERY HIGH' | 'HIGH' | 'MED DEMAND' | 'LOW DEMAND';
  competitorAvgPrice: number;
  driverReason: string;
  strategyAlert?: string;
  totalInventory: number;
  availableRooms: number;
  occupiedRooms: number;
  occupancyPercent: number;
  revPar: number;
  priceElasticity: number; // e.g. -1.2
  lastUpdated: string;
}

export interface DemandForecastDay {
  id: string;
  date: string; // e.g. "2026-10-24"
  dayName: string; // "Today", "Tomorrow", "Thursday", "Friday", etc.
  dateLabel: string; // "Oct 24"
  recommendedPrice: number;
  currentOccupancy: number; // %
  predictedDemand: number; // %
  demandLevel: 'VERY HIGH' | 'HIGH' | 'MEDIUM' | 'LOW';
  localEvents: string[];
  eventImpactPercent: number;
  confidenceScore: number; // %
  strategyNote: string;
}

export interface CompetitorProperty {
  id: string;
  name: string;
  category: string;
  distanceKm: number;
  standardRate: number;
  deluxeRate: number;
  suiteRate: number;
  estimatedOccupancy: number;
  rateChangeVsYesterday: number;
  parityViolation?: {
    channel: string;
    difference: number;
  };
}

// Alias for backwards compatibility
export type CompetitorHotel = CompetitorProperty;

export interface BookingRecord {
  id: string;
  bookingRef: string;
  guestName: string;
  guestCohort: string;
  roomTypeName: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  channel: string;
  ratePerNight: number;
  totalAmount: number;
  status: 'Confirmed' | 'Checked-in' | 'Cancelled';
}

export interface RevenueTask {
  id: string;
  title: string;
  description: string;
  priority: 'P0' | 'P1' | 'P2';
  category: 'PRICING' | 'COMPETITOR' | 'INVENTORY' | 'PARITY' | 'STRATEGY';
  completed: boolean;
  estimatedRevenueImpact?: string;
  createdAt: string;
  completedAt?: string;
}

// Alias for backwards compatibility
export type TaskItem = RevenueTask;

export interface AIChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  text: string;
  timestamp: string;
  source?: string;
}

// Alias for backwards compatibility
export type AICheMessage = AIChatMessage;

export interface SubscriptionInfo {
  tier: 'Starter 7-Day Demo' | 'Professional Growth' | 'Enterprise Multi-Property';
  status: 'Active Trial' | 'Active Subscription' | 'Pending Renewal';
  trialDaysRemaining: number;
  maxRooms: number;
  features: string[];
  renewalDate: string;
}
