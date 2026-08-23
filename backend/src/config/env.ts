import dotenv from 'dotenv';
dotenv.config();

export const ENV = {
  PORT: parseInt(process.env.PORT || '3000', 10),
  NODE_ENV: process.env.NODE_ENV || 'development',
  DATABASE_PATH: process.env.DATABASE_PATH || './data/revora.db',
  JWT_SECRET: process.env.JWT_SECRET || 'revora-dev-secret-key-2026',
  GEMINI_API_KEY: process.env.GEMINI_API_KEY || '',
  GOOGLE_CLIENT_ID: process.env.GOOGLE_CLIENT_ID || '',
  CORS_ORIGIN: process.env.CORS_ORIGIN || '*',

  get isProduction(): boolean {
    return this.NODE_ENV === 'production';
  },

  get isDevelopment(): boolean {
    return this.NODE_ENV === 'development';
  },

  validate(): void {
    if (this.isProduction && this.JWT_SECRET === 'revora-dev-secret-key-2026') {
      throw new Error('JWT_SECRET must be changed from default in production');
    }
  },
};
