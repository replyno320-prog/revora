export type UserRole = 'owner' | 'revenue_manager' | 'hotel_manager' | 'admin';

export interface UserEntity {
  id: string;
  email: string;
  password_hash: string;
  salt: string;
  name: string;
  role: UserRole;
  hotel_id: string;
  hotel_name: string;
  avatar_url?: string;
  provider?: 'google' | 'corporate' | 'demo';
  is_demo?: number;
  created_at: string;
}

export interface UserDTO {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  hotelId: string;
  hotelName: string;
  avatarUrl?: string;
  provider?: string;
  isDemo?: boolean;
}

export function toUserDTO(entity: UserEntity): UserDTO {
  return {
    id: entity.id,
    email: entity.email,
    name: entity.name,
    role: entity.role,
    hotelId: entity.hotel_id,
    hotelName: entity.hotel_name,
    avatarUrl: entity.avatar_url || undefined,
    provider: entity.provider || 'corporate',
    isDemo: Boolean(entity.is_demo),
  };
}
