export interface HotelEntity {
  id: string;
  name: string;
  location: string;
  cluster: string;
  type: string;
  total_rooms: number;
  occupancy_rate: number;
  adr: number;
  revpar: number;
  revenue_monthly: number;
  demand_score: number;
  demand_level: string;
  pricing_status: string;
  rating: number;
  currency: string;
  currency_symbol: string;
  exchange_rate_usd: number;
  image_url?: string;
  description: string;
}

export interface RevenueKPIs {
  occupancyRate: number;
  occupancyDeltaVsLastWeek: number;
  totalRevenue: number;
  revenueDeltaVsLastWeek: number;
  totalBookings: number;
  bookingsDeltaVsLastWeek: number;
  adr: number;
  adrDeltaVsLastWeek: number;
  revpar: number;
  revparDeltaVsLastWeek: number;
  projectedRevPar: number;
  occForecast: number;
  marketCompression: 'High' | 'Moderate' | 'Low';
  compressionDetails: string;
}
