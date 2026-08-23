import express from 'express';
import dotenv from 'dotenv';
import { createApp } from './app';
import { initializeDatabaseSchema } from './config/schema';
import { ENV } from './config/env';
import { logger } from './config/logger';

dotenv.config();

async function startServer() {
  try {
    await initializeDatabaseSchema();
    logger.info('Database initialized and ready.');

    const app = createApp();

    const PORT = ENV.PORT;

    app.listen(PORT, '0.0.0.0', () => {
      console.log('=========================================');
      console.log(` REVORA Backend running on port ${PORT} `);
      console.log(' Ready to optimize hotel revenue');
      console.log(' Database: SQLite (sql.js persistent)');
      console.log('=========================================');
    });
  } catch (err: any) {
    logger.error('Failed to start REVORA server', {
      error: err.message,
      stack: err.stack,
    });

    process.exit(1);
  }
}

startServer();