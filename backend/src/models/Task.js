"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.toTaskDTO = toTaskDTO;
function toTaskDTO(entity) {
    return {
        id: entity.id,
        title: entity.title,
        description: entity.description,
        priority: entity.priority,
        category: entity.category,
        completed: Boolean(entity.completed),
        estimatedRevenueImpact: entity.estimated_revenue_impact || undefined,
        createdAt: entity.created_at,
        completedAt: entity.completed_at || undefined,
    };
}
