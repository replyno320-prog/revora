import { dbQuery, dbExecute } from '../config/database';
import { RoomEntity } from '../models/Room';

export const roomRepository = {
  findByHotelId(hotelId: string): RoomEntity[] {
    return dbQuery<RoomEntity>('SELECT * FROM room_types WHERE hotel_id = ? ORDER BY current_price DESC', [hotelId]);
  },

  findById(id: string, hotelId: string): RoomEntity | null {
    const rows = dbQuery<RoomEntity>('SELECT * FROM room_types WHERE id = ? AND hotel_id = ? LIMIT 1', [id, hotelId]);
    return rows[0] || null;
  },

  updateCurrentPrice(id: string, hotelId: string, price: number): RoomEntity | null {
    const now = new Date().toISOString().split('T')[0];
    dbExecute('UPDATE room_types SET current_price = ?, last_updated = ? WHERE id = ? AND hotel_id = ?', [price, now, id, hotelId]);
    return this.findById(id, hotelId);
  },

  applyAllRecommendedPrices(hotelId: string): RoomEntity[] {
    const now = new Date().toISOString().split('T')[0];
    dbExecute('UPDATE room_types SET current_price = recommended_price, last_updated = ? WHERE hotel_id = ?', [now, hotelId]);
    return this.findByHotelId(hotelId);
  },
};
