import { dbQuery, dbExecute } from '../config/database';
import { UserEntity } from '../models/User';

export interface SessionRecord {
  token: string;
  user_id: string;
  created_at: string;
  expires_at: string;
}

export const sessionRepository = {
  createSession(token: string, userId: string, durationDays = 7): void {
    const now = new Date();
    const expires = new Date(now.getTime() + durationDays * 24 * 60 * 60 * 1000);

    dbExecute(
      `INSERT INTO sessions (token, user_id, created_at, expires_at) VALUES (?, ?, ?, ?)`,
      [token, userId, now.toISOString(), expires.toISOString()]
    );
  },

  findUserByToken(token: string): UserEntity | null {
    const sql = `
      SELECT u.* FROM users u
      JOIN sessions s ON u.id = s.user_id
      WHERE s.token = ? AND s.expires_at > ?
      LIMIT 1
    `;
    const rows = dbQuery<UserEntity>(sql, [token, new Date().toISOString()]);
    return rows[0] || null;
  },

  deleteSession(token: string): void {
    dbExecute(`DELETE FROM sessions WHERE token = ?`, [token]);
  },
};
