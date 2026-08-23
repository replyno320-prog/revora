"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.toCompetitorDTO = toCompetitorDTO;
function toCompetitorDTO(entity) {
    let parityViolation = undefined;
    if (entity.parity_violation) {
        try {
            parityViolation = JSON.parse(entity.parity_violation);
        }
        catch (_a) {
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
