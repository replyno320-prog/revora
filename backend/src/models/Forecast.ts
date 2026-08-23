export interface DemandForecastEntity {
  id: string;
  hotel_id: string;
  date: string;
  day_name: string;
  date_label: string;
  recommended_price: number;
  current_occupancy: number;
  predicted_demand: number;
  demand_level: string;
  local_events?: string;
  event_impact_percent: number;
  confidence_score: number;
  strategy_note?: string;
}

export interface DemandForecastDTO {
  id: string;
  date: string;
  dayName: string;
  dateLabel: string;
  recommendedPrice: number;
  currentOccupancy: number;
  predictedDemand: number;
  demandLevel: 'VERY HIGH' | 'HIGH' | 'MEDIUM' | 'LOW';
  localEvents: string[];
  eventImpactPercent: number;
  confidenceScore: number;
  strategyNote: string;
}

export function toForecastDTO(entity: DemandForecastEntity): DemandForecastDTO {
  let events: string[] = [];
  if (entity.local_events) {
    try {
      events = JSON.parse(entity.local_events);
    } catch {
      events = [];
    }
  }

  return {
    id: entity.id,
    date: entity.date,
    dayName: entity.day_name,
    dateLabel: entity.date_label,
    recommendedPrice: entity.recommended_price,
    currentOccupancy: entity.current_occupancy,
    predictedDemand: entity.predicted_demand,
    demandLevel: entity.demand_level as any,
    localEvents: events,
    eventImpactPercent: entity.event_impact_percent,
    confidenceScore: entity.confidence_score,
    strategyNote: entity.strategy_note || '',
  };
}
