import { roomRepository } from '../repositories/roomRepository';
import { RoomDTO, toRoomDTO } from '../models/Room';
import { AppError } from '../constants/errors';

export const roomService = {
  getRoomsByHotel(hotelId: string): RoomDTO[] {
    const rooms = roomRepository.findByHotelId(hotelId);
    return rooms.map(toRoomDTO);
  },

  applySingleRoomPrice(roomId: string, hotelId: string): RoomDTO {
    const room = roomRepository.findById(roomId, hotelId);
    if (!room) {
      throw new AppError(`Room '${roomId}' not found for property '${hotelId}'.`, 404, 'NOT_FOUND');
    }

    const updated = roomRepository.updateCurrentPrice(roomId, hotelId, room.recommended_price);
    if (!updated) {
      throw new AppError('Failed to update room price.', 500, 'INTERNAL_ERROR');
    }

    return toRoomDTO(updated);
  },

  applyAllPrices(hotelId: string): RoomDTO[] {
    const updated = roomRepository.applyAllRecommendedPrices(hotelId);
    return updated.map(toRoomDTO);
  },
};
