import { dbQuery } from '../config/database';
import { BookingEntity, BookingDTO, toBookingDTO } from '../models/Booking';

export const bookingRepository = {
  findByHotelId(hotelId: string): BookingEntity[] {
    return dbQuery<BookingEntity>(
      'SELECT * FROM bookings WHERE hotel_id = ? ORDER BY check_in DESC',
      [hotelId]
    );
  },
};

export const bookingService = {
  getBookingsByHotel(hotelId: string): BookingDTO[] {
    const rows = bookingRepository.findByHotelId(hotelId);
    return rows.map(toBookingDTO);
  },
};
