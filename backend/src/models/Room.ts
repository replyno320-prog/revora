export interface RoomEntity {
  id: string;
  hotel_id: string;
  name: string;
  category: string;
  base_price: number;
  current_price: number;
  recommended_price: number;
  ai_adjustment_percent: number;
  demand_level: string;
  competitor_avg_price: number;
  driver_reason?: string;
  strategy_alert?: string;
  total_inventory: number;
  available_rooms: number;
  occupied_rooms: number;
  occupancy_percent: number;
  revpar: number;
  price_elasticity: number;
  last_updated: string;
}

export interface RoomDTO {
  id: string;
  name: string;
  category: string;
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
  priceElasticity: number;
  lastUpdated: string;
}

export function toRoomDTO(entity: RoomEntity): RoomDTO {
  return {
    id: entity.id,
    name: entity.name,
    category: entity.category,
    basePrice: entity.base_price,
    currentPrice: entity.current_price,
    recommendedPrice: entity.recommended_price,
    aiAdjustmentPercent: entity.ai_adjustment_percent,
    demandLevel: entity.demand_level as any,
    competitorAvgPrice: entity.competitor_avg_price,
    driverReason: entity.driver_reason || '',
    strategyAlert: entity.strategy_alert || undefined,
    totalInventory: entity.total_inventory,
    availableRooms: entity.available_rooms,
    occupiedRooms: entity.occupied_rooms,
    occupancyPercent: entity.occupancy_percent,
    revPar: entity.revpar,
    priceElasticity: entity.price_elasticity,
    lastUpdated: entity.last_updated,
  };
}
