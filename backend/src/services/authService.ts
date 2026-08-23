import { userRepository } from '../repositories/userRepository';
import { sessionRepository } from '../repositories/sessionRepository';
import { hashPassword, generateSalt, generateToken } from '../utils/password';
import { AppError } from '../constants/errors';
import { UserEntity, toUserDTO, UserDTO } from '../models/User';

export const authService = {
  login(email: string, pass: string): { token: string; user: UserDTO } {
    const user = userRepository.findByEmail(email);
    if (!user) {
      throw new AppError('Invalid email or password.', 401, 'AUTHENTICATION_FAILED');
    }

    const computed = hashPassword(pass, user.salt);
    if (computed !== user.password_hash) {
      throw new AppError('Invalid email or password.', 401, 'AUTHENTICATION_FAILED');
    }

    const token = generateToken();
    sessionRepository.createSession(token, user.id);

    return { token, user: toUserDTO(user) };
  },

  register(data: { email: string; password: string; name: string; role?: string; hotelName?: string }): { token: string; user: UserDTO } {
    const existing = userRepository.findByEmail(data.email);
    if (existing) {
      throw new AppError('An account with this email already exists.', 409, 'USER_EXISTS');
    }

    const salt = generateSalt();
    const password_hash = hashPassword(data.password, salt);
    const newUser: UserEntity = {
      id: `usr-${Date.now()}`,
      email: data.email,
      password_hash,
      salt,
      name: data.name,
      role: (data.role as any) || 'revenue_manager',
      hotel_id: 'hotel-nashik-resort',
      hotel_name: data.hotelName || 'Grand Revora Nashik Resort & Vineyard',
      provider: 'corporate',
      is_demo: 0,
      created_at: new Date().toISOString(),
    };

    userRepository.create(newUser);
    const token = generateToken();
    sessionRepository.createSession(token, newUser.id);

    return { token, user: toUserDTO(newUser) };
  },

  googleAuth(data: { googleToken?: string; email: string; name?: string; avatarUrl?: string }): { token: string; user: UserDTO } {
    if (!data.email) {
      throw new AppError('Google authentication payload missing email.', 400, 'OAUTH_FAILED');
    }

    const cleanEmail = data.email.toLowerCase().trim();
    let user = userRepository.findByEmail(cleanEmail);

    if (!user) {
      const salt = generateSalt();
      const password_hash = hashPassword(generateToken(), salt);
      user = {
        id: `usr-g-${Date.now()}`,
        email: cleanEmail,
        password_hash,
        salt,
        name: data.name || 'Google Executive User',
        role: 'revenue_manager',
        hotel_id: 'hotel-nashik-resort',
        hotel_name: 'Grand Revora Nashik Resort & Vineyard',
        avatar_url: data.avatarUrl || undefined,
        provider: 'google',
        is_demo: 0,
        created_at: new Date().toISOString(),
      };
      userRepository.create(user);
    } else {
      userRepository.update(user.id, {
        name: data.name || user.name,
        avatar_url: data.avatarUrl || user.avatar_url,
        provider: 'google',
      });
      user = userRepository.findById(user.id)!;
    }

    const token = generateToken();
    sessionRepository.createSession(token, user.id);

    return { token, user: toUserDTO(user) };
  },

  logout(token: string): void {
    sessionRepository.deleteSession(token);
  },
};
