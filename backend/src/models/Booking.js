"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.toBookingDTO = toBookingDTO;
function toBookingDTO(entity) {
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
        status: entity.status,
    };
}
