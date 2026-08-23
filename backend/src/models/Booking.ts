export interface BookingEntity {
  id: string;
  hotel_id: string;
  booking_ref: string;
  guest_name: string;
  guest_cohort: string;
  room_type_name: string;
  check_in: string;
  check_out: string;
  nights: number;
  channel: string;
  rate_per_night: number;
  total_amount: number;
  status: string;
}

export interface BookingDTO {
  id: string;
  bookingRef: string;
  guestName: string;
  guestCohort: string;
  roomTypeName: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  channel: string;
  ratePerNight: number;
  totalAmount: number;
  status: 'Confirmed' | 'Checked-in' | 'Cancelled';
}

export function toBookingDTO(entity: BookingEntity): BookingDTO {
  return {
    id: entity.id,
    bookingRef: entity.booking_ref,
    guestName: entity.guest_name,
    guestCohort: entity.guest_cohort,
    roomTypeName: entity.room_type_name,
    checkIn: entity.check_in,
    checkOut: entity.check_out,
    nights: entity.nights,
    channel: entity.channel,
    ratePerNight: entity.rate_per_night,
    totalAmount: entity.total_amount,
    status: entity.status as any,
  };
}
