import express, { Express } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { ENV } from './config/env';
import { errorHandler } from './middlewares/errorHandler';

// Route Imports
import authRoutes from './routes/auth.routes';
import aiRoutes from './routes/ai.routes';
import hotelRoutes from './routes/hotel.routes';
import roomRoutes from './routes/room.routes';
import forecastRoutes from './routes/forecast.routes';
import competitorRoutes from './routes/competitor.routes';
import bookingRoutes from './routes/booking.routes';
import taskRoutes from './routes/task.routes';

export function createApp(): Express {
  const app = express();

  // Security & Middleware Stack
  app.use(helmet({
    contentSecurityPolicy: false, // Vite handles CSP in dev
  }));
  app.use(cors({
    origin: ENV.CORS_ORIGIN,
    credentials: true,
  }));
  app.use(express.json({ limit: '10mb' }));
  app.use(express.urlencoded({ extended: true }));

  // Health Check Endpoint
  app.get('/api/health', (req, res) => {
    res.json({
      status: 'healthy',
      platform: 'REVORA AI Revenue Optimization',
      version: '1.0.0',
      timestamp: new Date().toISOString(),
      environment: ENV.NODE_ENV,
    });
  });

  // Mount API Modules
  app.use('/api/auth', authRoutes);
  app.use('/api/ai', aiRoutes);

  // Modular V1 Data APIs
  app.use('/api/v1/hotels', hotelRoutes);
  app.use('/api/v1/hotels', roomRoutes);
  app.use('/api/v1/hotels', forecastRoutes);
  app.use('/api/v1/hotels', competitorRoutes);
  app.use('/api/v1/hotels', bookingRoutes);
  app.use('/api/v1/hotels', taskRoutes);

  // Centralized Error Handler (must be last)
  app.use(errorHandler);

  return app;
}
