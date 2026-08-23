import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { createApp } from './app';
import { initializeDatabaseSchema } from './config/schema';
import { ENV } from './config/env';
import { logger } from './config/logger';

dotenv.config();

async function startServer() {
  try {
    // 1. Initialize Database Schema & Seed Data
    await initializeDatabaseSchema();
    logger.info('Database initialized and ready.');

    // 2. Create Express App
    const app = createApp();

    // 3. Vite Middleware (Dev) vs Static Frontend Files (Prod)
    const frontendDir = path.resolve(process.cwd(), 'frontend');
    
    if (ENV.NODE_ENV !== 'production') {
      try {
        const vite = await createViteServer({
          root: frontendDir,
          server: { middlewareMode: true },
          appType: 'spa',
        });
        app.use(vite.middlewares);
        logger.info('Vite dev middleware attached for frontend.', { root: frontendDir });
      } catch (err: any) {
        logger.warn('Vite dev middleware not loaded (running API standalone mode)', { error: err.message });
      }
    } else {
      const distPath = path.join(frontendDir, 'dist');
      app.use(express.static(distPath));
      app.get('*', (req, res) => {
        res.sendFile(path.join(distPath, 'index.html'));
      });
    }

    // 4. Start Server
    const PORT = ENV.PORT;
    app.listen(PORT, '0.0.0.0', () => {
      console.log(`=========================================`);
      console.log(` REVORA Backend running on port ${PORT}  `);
      console.log(` Ready to optimize hotel revenue         `);
      console.log(` Database: SQLite (sql.js persistent)    `);
      console.log(`=========================================`);
    });
  } catch (err: any) {
    logger.error('Failed to start REVORA server', { error: err.message, stack: err.stack });
    process.exit(1);
  }
}

startServer();
