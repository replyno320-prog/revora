"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.initializeDatabaseSchema = initializeDatabaseSchema;
const database_1 = require("./database");
const logger_1 = require("./logger");
const crypto_1 = __importDefault(require("crypto"));
const mockData_1 = require("../data/mockData");
function hashPassword(password, salt) {
    return crypto_1.default.pbkdf2Sync(password, salt, 1000, 64, 'sha512').toString('hex');
}
function generateSalt() {
    return crypto_1.default.randomBytes(16).toString('hex');
}
function initializeDatabaseSchema() {
    return __awaiter(this, void 0, void 0, function* () {
        yield (0, database_1.getDatabase)();
        logger_1.logger.info('Initializing SQLite database schema...');
        // 1. Users Table
        (0, database_1.dbExecute)(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      email TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      salt TEXT NOT NULL,
      name TEXT NOT NULL,
      role TEXT NOT NULL,
      hotel_id TEXT NOT NULL,
      hotel_name TEXT NOT NULL,
      avatar_url TEXT,
      provider TEXT DEFAULT 'corporate',
      is_demo INTEGER DEFAULT 0,
      created_at TEXT NOT NULL
    );
  `);
        // 2. Sessions Table
        (0, database_1.dbExecute)(`
    CREATE TABLE IF NOT EXISTS sessions (
      token TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      created_at TEXT NOT NULL,
      expires_at TEXT NOT NULL,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );
  `);
        // 3. Hotels Table
        (0, database_1.dbExecute)(`
    CREATE TABLE IF NOT EXISTS hotels (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      location TEXT NOT NULL,
      cluster TEXT NOT NULL,
      type TEXT NOT NULL,
      total_rooms INTEGER NOT NULL,
      occupancy_rate REAL NOT NULL,
      adr REAL NOT NULL,
      revpar REAL NOT NULL,
      revenue_monthly REAL NOT NULL,
      demand_score INTEGER NOT NULL,
      demand_level TEXT NOT NULL,
      pricing_status TEXT NOT NULL,
      rating REAL NOT NULL,
      currency TEXT DEFAULT 'INR',
      currency_symbol TEXT DEFAULT '₹',
      exchange_rate_usd REAL DEFAULT 0.012,
      image_url TEXT,
      description TEXT
    );
  `);
        // 4. Room Types Table
        (0, database_1.dbExecute)(`
    CREATE TABLE IF NOT EXISTS room_types (
      id TEXT PRIMARY KEY,
      hotel_id TEXT NOT NULL,
      name TEXT NOT NULL,
      category TEXT NOT NULL,
      base_price REAL NOT NULL,
      current_price REAL NOT NULL,
      recommended_price REAL NOT NULL,
      ai_adjustment_percent REAL NOT NULL,
      demand_level TEXT NOT NULL,
      competitor_avg_price REAL NOT NULL,
      driver_reason TEXT,
      strategy_alert TEXT,
      total_inventory INTEGER NOT NULL,
      available_rooms INTEGER NOT NULL,
      occupied_rooms INTEGER NOT NULL,
      occupancy_percent REAL NOT NULL,
      revpar REAL NOT NULL,
      price_elasticity REAL NOT NULL,
      last_updated TEXT NOT NULL,
      FOREIGN KEY (hotel_id) REFERENCES hotels(id) ON DELETE CASCADE
    );
  `);
        // 5. Demand Forecasts Table
        (0, database_1.dbExecute)(`
    CREATE TABLE IF NOT EXISTS demand_forecasts (
      id TEXT PRIMARY KEY,
      hotel_id TEXT NOT NULL,
      date TEXT NOT NULL,
      day_name TEXT NOT NULL,
      date_label TEXT NOT NULL,
      recommended_price REAL NOT NULL,
      current_occupancy REAL NOT NULL,
      predicted_demand REAL NOT NULL,
      demand_level TEXT NOT NULL,
      local_events TEXT,
      event_impact_percent REAL NOT NULL,
      confidence_score REAL NOT NULL,
      strategy_note TEXT,
      FOREIGN KEY (hotel_id) REFERENCES hotels(id) ON DELETE CASCADE
    );
  `);
        // 6. Competitor Properties Table
        (0, database_1.dbExecute)(`
    CREATE TABLE IF NOT EXISTS competitor_properties (
      id TEXT PRIMARY KEY,
      hotel_id TEXT NOT NULL,
      name TEXT NOT NULL,
      category TEXT NOT NULL,
      distance_km REAL NOT NULL,
      standard_rate REAL NOT NULL,
      deluxe_rate REAL NOT NULL,
      suite_rate REAL NOT NULL,
      estimated_occupancy REAL NOT NULL,
      rate_change_vs_yesterday REAL NOT NULL,
      parity_violation TEXT,
      FOREIGN KEY (hotel_id) REFERENCES hotels(id) ON DELETE CASCADE
    );
  `);
        // 7. Bookings Table
        (0, database_1.dbExecute)(`
    CREATE TABLE IF NOT EXISTS bookings (
      id TEXT PRIMARY KEY,
      hotel_id TEXT NOT NULL,
      booking_ref TEXT NOT NULL,
      guest_name TEXT NOT NULL,
      guest_cohort TEXT NOT NULL,
      room_type_name TEXT NOT NULL,
      check_in TEXT NOT NULL,
      check_out TEXT NOT NULL,
      nights INTEGER NOT NULL,
      channel TEXT NOT NULL,
      rate_per_night REAL NOT NULL,
      total_amount REAL NOT NULL,
      status TEXT NOT NULL,
      FOREIGN KEY (hotel_id) REFERENCES hotels(id) ON DELETE CASCADE
    );
  `);
        // 8. Revenue Tasks Table
        (0, database_1.dbExecute)(`
    CREATE TABLE IF NOT EXISTS revenue_tasks (
      id TEXT PRIMARY KEY,
      hotel_id TEXT NOT NULL,
      title TEXT NOT NULL,
      description TEXT NOT NULL,
      priority TEXT NOT NULL,
      category TEXT NOT NULL,
      completed INTEGER DEFAULT 0,
      estimated_revenue_impact TEXT,
      created_at TEXT NOT NULL,
      completed_at TEXT,
      FOREIGN KEY (hotel_id) REFERENCES hotels(id) ON DELETE CASCADE
    );
  `);
        // Indexes
        (0, database_1.dbExecute)(`CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);`);
        (0, database_1.dbExecute)(`CREATE INDEX IF NOT EXISTS idx_sessions_token ON sessions(token);`);
        (0, database_1.dbExecute)(`CREATE INDEX IF NOT EXISTS idx_room_types_hotel ON room_types(hotel_id);`);
        (0, database_1.dbExecute)(`CREATE INDEX IF NOT EXISTS idx_bookings_hotel ON bookings(hotel_id);`);
        (0, database_1.dbExecute)(`CREATE INDEX IF NOT EXISTS idx_tasks_hotel ON revenue_tasks(hotel_id);`);
        logger_1.logger.info('Database schema verified.');
        // Seed default data if empty
        seedDatabaseIfEmpty();
    });
}
function seedDatabaseIfEmpty() {
    var _a, _b;
    const userCount = ((_a = (0, database_1.dbQuery)('SELECT count(*) as count FROM users')[0]) === null || _a === void 0 ? void 0 : _a.count) || 0;
    if (userCount === 0) {
        logger_1.logger.info('Seeding default users...');
        const now = new Date().toISOString();
        const seedAccounts = [
            { id: 'usr-1', email: 'owner@revora.com', name: 'Rajesh Singhania', role: 'owner', hotelId: 'hotel-nashik-resort', hotelName: 'Grand Revora Nashik Resort & Vineyard', pass: 'Revora2026!', isDemo: 0 },
            { id: 'usr-2', email: 'revenue@revora.com', name: 'Priya Sharma', role: 'revenue_manager', hotelId: 'hotel-nashik-resort', hotelName: 'Grand Revora Nashik Resort & Vineyard', pass: 'Revora2026!', isDemo: 0 },
            { id: 'usr-3', email: 'gm@revora.com', name: 'Aditya Kulkarni', role: 'hotel_manager', hotelId: 'hotel-nashik-resort', hotelName: 'Grand Revora Nashik Resort & Vineyard', pass: 'Revora2026!', isDemo: 0 },
            { id: 'usr-4', email: 'admin@revora.ai', name: 'Pranav Zalte (System Admin)', role: 'admin', hotelId: 'hotel-the-nashik-inn', hotelName: 'Hotel The Nashik Inn', pass: 'admin123', isDemo: 1 },
            { id: 'usr-5', email: 'demo@revora.com', name: 'Guest Hospitality Analyst', role: 'revenue_manager', hotelId: 'hotel-nashik-resort', hotelName: 'Grand Revora Nashik Resort (Demo)', pass: 'demo123', isDemo: 1 },
        ];
        for (const acc of seedAccounts) {
            const salt = generateSalt();
            const passwordHash = hashPassword(acc.pass, salt);
            (0, database_1.dbExecute)(`INSERT INTO users (id, email, password_hash, salt, name, role, hotel_id, hotel_name, provider, is_demo, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`, [acc.id, acc.email.toLowerCase(), passwordHash, salt, acc.name, acc.role, acc.hotelId, acc.hotelName, 'corporate', acc.isDemo, now]);
        }
        logger_1.logger.info('Default users seeded.');
    }
    const hotelCount = ((_b = (0, database_1.dbQuery)('SELECT count(*) as count FROM hotels')[0]) === null || _b === void 0 ? void 0 : _b.count) || 0;
    if (hotelCount === 0) {
        logger_1.logger.info('Seeding hotels and property telemetry...');
        for (const h of mockData_1.HOTEL_PROPERTIES) {
            (0, database_1.dbExecute)(`INSERT INTO hotels (id, name, location, cluster, type, total_rooms, occupancy_rate, adr, revpar, revenue_monthly, demand_score, demand_level, pricing_status, rating, currency, currency_symbol, exchange_rate_usd, image_url, description) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`, [h.id, h.name, h.location, h.cluster, h.type, h.totalRooms, h.occupancyRate, h.adr, h.revpar, h.revenueMonthly, h.demandScore, h.demandLevel, h.pricingStatus, h.rating, h.currency, h.currencySymbol, h.exchangeRateToUSD, h.imageUrl || null, h.description]);
            const dataset = (0, mockData_1.getHotelDataset)(h.id);
            // Seed rooms
            for (const r of dataset.rooms) {
                (0, database_1.dbExecute)(`INSERT OR IGNORE INTO room_types (id, hotel_id, name, category, base_price, current_price, recommended_price, ai_adjustment_percent, demand_level, competitor_avg_price, driver_reason, strategy_alert, total_inventory, available_rooms, occupied_rooms, occupancy_percent, revpar, price_elasticity, last_updated) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`, [`${h.id}-${r.id}`, h.id, r.name, r.category, r.basePrice, r.currentPrice, r.recommendedPrice, r.aiAdjustmentPercent, r.demandLevel, r.competitorAvgPrice, r.driverReason || null, r.strategyAlert || null, r.totalInventory, r.availableRooms, r.occupiedRooms, r.occupancyPercent, r.revPar, r.priceElasticity, r.lastUpdated]);
            }
            // Seed forecast
            for (const f of dataset.forecast) {
                (0, database_1.dbExecute)(`INSERT OR IGNORE INTO demand_forecasts (id, hotel_id, date, day_name, date_label, recommended_price, current_occupancy, predicted_demand, demand_level, local_events, event_impact_percent, confidence_score, strategy_note) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`, [`${h.id}-${f.id}`, h.id, f.date, f.dayName, f.dateLabel, f.recommendedPrice, f.currentOccupancy, f.predictedDemand, f.demandLevel, JSON.stringify(f.localEvents), f.eventImpactPercent, f.confidenceScore, f.strategyNote]);
            }
            // Seed competitors
            for (const c of dataset.competitors) {
                (0, database_1.dbExecute)(`INSERT OR IGNORE INTO competitor_properties (id, hotel_id, name, category, distance_km, standard_rate, deluxe_rate, suite_rate, estimated_occupancy, rate_change_vs_yesterday, parity_violation) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`, [`${h.id}-${c.id}`, h.id, c.name, c.category, c.distanceKm, c.standardRate, c.deluxeRate, c.suiteRate, c.estimatedOccupancy, c.rateChangeVsYesterday, c.parityViolation ? JSON.stringify(c.parityViolation) : null]);
            }
            // Seed bookings
            for (const b of dataset.bookings) {
                (0, database_1.dbExecute)(`INSERT OR IGNORE INTO bookings (id, hotel_id, booking_ref, guest_name, guest_cohort, room_type_name, check_in, check_out, nights, channel, rate_per_night, total_amount, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`, [`${h.id}-${b.id}`, h.id, b.bookingRef, b.guestName, b.guestCohort, b.roomTypeName, b.checkIn, b.checkOut, b.nights, b.channel, b.ratePerNight, b.totalAmount, b.status]);
            }
            // Seed tasks
            for (const t of dataset.tasks) {
                (0, database_1.dbExecute)(`INSERT OR IGNORE INTO revenue_tasks (id, hotel_id, title, description, priority, category, completed, estimated_revenue_impact, created_at, completed_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`, [`${h.id}-${t.id}`, h.id, t.title, t.description, t.priority, t.category, t.completed ? 1 : 0, t.estimatedRevenueImpact || null, t.createdAt, t.completedAt || null]);
            }
        }
        logger_1.logger.info('Hotel telemetry data seeded successfully.');
    }
    (0, database_1.saveDatabase)();
}
