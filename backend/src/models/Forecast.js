"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.toForecastDTO = toForecastDTO;
function toForecastDTO(entity) {
    let events = [];
    if (entity.local_events) {
        try {
            events = JSON.parse(entity.local_events);
        }
        catch (_a) {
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
        demandLevel: entity.demand_level,
        localEvents: events,
        eventImpactPercent: entity.event_impact_percent,
        confidenceScore: entity.confidence_score,
        strategyNote: entity.strategy_note || '',
    };
}
