"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.hotelService = void 0;
const hotelRepository_1 = require("../repositories/hotelRepository");
const errors_1 = require("../constants/errors");
exports.hotelService = {
    getAllHotels() {
        return hotelRepository_1.hotelRepository.findAll();
    },
    getHotelById(id) {
        const hotel = hotelRepository_1.hotelRepository.findById(id);
        if (!hotel) {
            throw new errors_1.AppError(`Hotel with ID '${id}' not found.`, 404, 'NOT_FOUND');
        }
        return hotel;
    },
    getHotelKPIs(id) {
        const hotel = this.getHotelById(id);
        const marketComp = hotel.demand_level === 'VERY HIGH' ? 'High' : hotel.demand_level === 'HIGH' ? 'Moderate' : 'Low';
        return {
            occupancyRate: hotel.occupancy_rate,
            occupancyDeltaVsLastWeek: 5.4,
            totalRevenue: hotel.revenue_monthly,
            revenueDeltaVsLastWeek: 11.2,
            totalBookings: Math.round(hotel.total_rooms * 0.85 * 24),
            bookingsDeltaVsLastWeek: 7.1,
            adr: hotel.adr,
            adrDeltaVsLastWeek: 8.5,
            revpar: hotel.revpar,
            revparDeltaVsLastWeek: 13.8,
            projectedRevPar: Math.round(hotel.revpar * 1.12),
            occForecast: Math.min(100, hotel.occupancy_rate + 6),
            marketCompression: marketComp,
            compressionDetails: `${hotel.name} capturing steady demand from ${hotel.cluster} with AI-optimized yield pacing.`,
        };
    },
};
