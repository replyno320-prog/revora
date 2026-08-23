"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.toRoomDTO = toRoomDTO;
function toRoomDTO(entity) {
    return {
        id: entity.id,
        name: entity.name,
        category: entity.category,
        basePrice: entity.base_price,
        currentPrice: entity.current_price,
        recommendedPrice: entity.recommended_price,
        aiAdjustmentPercent: entity.ai_adjustment_percent,
        demandLevel: entity.demand_level,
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
