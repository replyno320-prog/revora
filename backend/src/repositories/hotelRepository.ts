import { dbQuery } from '../config/database';
import { HotelEntity } from '../models/Hotel';

export const hotelRepository = {
  findAll(): HotelEntity[] {
    return dbQuery<HotelEntity>('SELECT * FROM hotels ORDER BY name ASC');
  },

  findById(id: string): HotelEntity | null {
    const rows = dbQuery<HotelEntity>('SELECT * FROM hotels WHERE id = ? LIMIT 1', [id]);
    return rows[0] || null;
  },
};
