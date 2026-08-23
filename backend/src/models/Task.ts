export interface RevenueTaskEntity {
  id: string;
  hotel_id: string;
  title: string;
  description: string;
  priority: string;
  category: string;
  completed: number;
  estimated_revenue_impact?: string;
  created_at: string;
  completed_at?: string;
}

export interface RevenueTaskDTO {
  id: string;
  title: string;
  description: string;
  priority: 'P0' | 'P1' | 'P2';
  category: 'PRICING' | 'COMPETITOR' | 'INVENTORY' | 'PARITY' | 'STRATEGY';
  completed: boolean;
  estimatedRevenueImpact?: string;
  createdAt: string;
  completedAt?: string;
}

export function toTaskDTO(entity: RevenueTaskEntity): RevenueTaskDTO {
  return {
    id: entity.id,
    title: entity.title,
    description: entity.description,
    priority: entity.priority as any,
    category: entity.category as any,
    completed: Boolean(entity.completed),
    estimatedRevenueImpact: entity.estimated_revenue_impact || undefined,
    createdAt: entity.created_at,
    completedAt: entity.completed_at || undefined,
  };
}
