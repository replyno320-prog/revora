import { dbQuery, dbExecute } from '../config/database';
import { UserEntity } from '../models/User';

export const userRepository = {
  findByEmail(email: string): UserEntity | null {
    const rows = dbQuery<UserEntity>('SELECT * FROM users WHERE email = ? LIMIT 1', [email.toLowerCase().trim()]);
    return rows[0] || null;
  },

  findById(id: string): UserEntity | null {
    const rows = dbQuery<UserEntity>('SELECT * FROM users WHERE id = ? LIMIT 1', [id]);
    return rows[0] || null;
  },

  create(user: UserEntity): UserEntity {
    dbExecute(
      `INSERT INTO users (id, email, password_hash, salt, name, role, hotel_id, hotel_name, avatar_url, provider, is_demo, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        user.id,
        user.email.toLowerCase().trim(),
        user.password_hash,
        user.salt,
        user.name,
        user.role,
        user.hotel_id,
        user.hotel_name,
        user.avatar_url || null,
        user.provider || 'corporate',
        user.is_demo ? 1 : 0,
        user.created_at,
      ]
    );
    return user;
  },

  update(id: string, updates: Partial<UserEntity>): UserEntity | null {
    const existing = this.findById(id);
    if (!existing) return null;

    const name = updates.name ?? existing.name;
    const avatarUrl = updates.avatar_url ?? existing.avatar_url ?? null;
    const provider = updates.provider ?? existing.provider ?? 'corporate';

    dbExecute(
      `UPDATE users SET name = ?, avatar_url = ?, provider = ? WHERE id = ?`,
      [name, avatarUrl, provider, id]
    );

    return this.findById(id);
  },
};
