import { AppError } from '../constants/errors';

export function validateLoginInput(body: any): { email: string; password: string } {
  const { email, password } = body || {};
  if (!email || typeof email !== 'string' || !email.includes('@')) {
    throw new AppError('A valid email address is required.', 400, 'MISSING_CREDENTIALS');
  }
  if (!password || typeof password !== 'string' || password.trim().length === 0) {
    throw new AppError('Password is required.', 400, 'MISSING_CREDENTIALS');
  }
  return { email: email.trim().toLowerCase(), password };
}

export function validateRegisterInput(body: any) {
  const { email, password, name, role, hotelName } = body || {};
  if (!email || !email.includes('@')) {
    throw new AppError('A valid email address is required.', 400, 'VALIDATION_ERROR');
  }
  if (!password || password.length < 4) {
    throw new AppError('Password must be at least 4 characters long.', 400, 'VALIDATION_ERROR');
  }
  if (!name || name.trim().length === 0) {
    throw new AppError('Name is required.', 400, 'VALIDATION_ERROR');
  }
  return { email: email.trim().toLowerCase(), password, name: name.trim(), role, hotelName };
}
