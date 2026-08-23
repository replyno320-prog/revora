import fs from 'fs';
import path from 'path';
import initSqlJs, { Database as SqlJsDatabase } from 'sql.js';
import { ENV } from './env';
import { logger } from './logger';

let dbInstance: SqlJsDatabase | null = null;
const dbFilePath = path.resolve(ENV.DATABASE_PATH);

export async function getDatabase(): Promise<SqlJsDatabase> {
  if (dbInstance) return dbInstance;

  const SQL = await initSqlJs();

  const dir = path.dirname(dbFilePath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  if (fs.existsSync(dbFilePath)) {
    const fileBuffer = fs.readFileSync(dbFilePath);
    dbInstance = new SQL.Database(fileBuffer);
    logger.info('Loaded existing SQLite database from file', { path: dbFilePath });
  } else {
    dbInstance = new SQL.Database();
    logger.info('Created new in-memory SQLite database', { path: dbFilePath });
  }

  return dbInstance;
}

export function saveDatabase(): void {
  if (!dbInstance) return;
  try {
    const data = dbInstance.export();
    const buffer = Buffer.from(data);
    const dir = path.dirname(dbFilePath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(dbFilePath, buffer);
  } catch (err: any) {
    logger.error('Failed to save database to disk', { error: err.message });
  }
}

// Helper utility for executing queries with parameters
export function dbQuery<T = any>(sql: string, params: any[] = []): T[] {
  if (!dbInstance) throw new Error('Database not initialized');
  const stmt = dbInstance.prepare(sql);
  stmt.bind(params);

  const results: T[] = [];
  while (stmt.step()) {
    results.push(stmt.getAsObject() as T);
  }
  stmt.free();
  return results;
}

export function dbExecute(sql: string, params: any[] = []): void {
  if (!dbInstance) throw new Error('Database not initialized');
  dbInstance.run(sql, params);
  saveDatabase();
}

export function dbRunTransaction(statements: { sql: string; params?: any[] }[]): void {
  if (!dbInstance) throw new Error('Database not initialized');
  dbInstance.run('BEGIN TRANSACTION;');
  try {
    for (const stmt of statements) {
      dbInstance.run(stmt.sql, stmt.params || []);
    }
    dbInstance.run('COMMIT;');
    saveDatabase();
  } catch (err) {
    dbInstance.run('ROLLBACK;');
    throw err;
  }
}
