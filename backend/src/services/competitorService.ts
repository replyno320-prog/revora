import { dbQuery } from '../config/database';
import { CompetitorEntity, CompetitorDTO, toCompetitorDTO } from '../models/Competitor';

export const competitorRepository = {
  findByHotelId(hotelId: string): CompetitorEntity[] {
    return dbQuery<CompetitorEntity>(
      'SELECT * FROM competitor_properties WHERE hotel_id = ? ORDER BY distance_km ASC',
      [hotelId]
    );
  },
};

export const competitorService = {
  getCompetitorsByHotel(hotelId: string): CompetitorDTO[] {
    const rows = competitorRepository.findByHotelId(hotelId);
    return rows.map(toCompetitorDTO);
  },
};
