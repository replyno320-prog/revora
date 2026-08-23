export interface CompetitorEntity {
  id: string;
  hotel_id: string;
  name: string;
  category: string;
  distance_km: number;
  standard_rate: number;
  deluxe_rate: number;
  suite_rate: number;
  estimated_occupancy: number;
  rate_change_vs_yesterday: number;
  parity_violation?: string;
}

export interface CompetitorDTO {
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

export function toCompetitorDTO(entity: CompetitorEntity): CompetitorDTO {
  let parityViolation: any = undefined;
  if (entity.parity_violation) {
    try {
      parityViolation = JSON.parse(entity.parity_violation);
    } catch {
      parityViolation = undefined;
    }
  }

  return {
    id: entity.id,
    name: entity.name,
    category: entity.category,
    distanceKm: entity.distance_km,
    standardRate: entity.standard_rate,
    deluxeRate: entity.deluxe_rate,
    suiteRate: entity.suite_rate,
    estimatedOccupancy: entity.estimated_occupancy,
    rateChangeVsYesterday: entity.rate_change_vs_yesterday,
    parityViolation,
  };
}
