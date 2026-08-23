import { dbQuery } from '../config/database';
import { DemandForecastEntity, DemandForecastDTO, toForecastDTO } from '../models/Forecast';

export const forecastRepository = {
  findByHotelId(hotelId: string): DemandForecastEntity[] {
    return dbQuery<DemandForecastEntity>(
      'SELECT * FROM demand_forecasts WHERE hotel_id = ? ORDER BY date ASC',
      [hotelId]
    );
  },
};

export const forecastService = {
  getForecastByHotel(hotelId: string): DemandForecastDTO[] {
    const rows = forecastRepository.findByHotelId(hotelId);
    return rows.map(toForecastDTO);
  },
};
