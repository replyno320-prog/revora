"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.toUserDTO = toUserDTO;
function toUserDTO(entity) {
    return {
        id: entity.id,
        email: entity.email,
        name: entity.name,
        role: entity.role,
        hotelId: entity.hotel_id,
        hotelName: entity.hotel_name,
        avatarUrl: entity.avatar_url || undefined,
        provider: entity.provider || 'corporate',
        isDemo: Boolean(entity.is_demo),
    };
}
