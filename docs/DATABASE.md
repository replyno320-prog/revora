# DATABASE SCHEMA SPECIFICATION

## Tables

### 1. `users`
- `id` (TEXT PRIMARY KEY)
- `email` (TEXT UNIQUE NOT NULL)
- `password_hash` (TEXT NOT NULL)
- `salt` (TEXT NOT NULL)
- `name` (TEXT NOT NULL)
- `role` (TEXT NOT NULL) -- 'owner', 'revenue_manager', 'hotel_manager', 'admin'
- `hotel_id` (TEXT NOT NULL)
- `hotel_name` (TEXT NOT NULL)
- `avatar_url` (TEXT)
- `provider` (TEXT DEFAULT 'corporate') -- 'google', 'corporate', 'demo'
- `is_demo` (INTEGER DEFAULT 0)
- `created_at` (TEXT NOT NULL)

### 2. `sessions`
- `token` (TEXT PRIMARY KEY)
- `user_id` (TEXT NOT NULL)
- `created_at` (TEXT NOT NULL)
- `expires_at` (TEXT NOT NULL)
- FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE

### 3. `hotels`
- `id` (TEXT PRIMARY KEY)
- `name` (TEXT NOT NULL)
- `location` (TEXT NOT NULL)
- `cluster` (TEXT NOT NULL)
- `type` (TEXT NOT NULL)
- `total_rooms` (INTEGER NOT NULL)
- `occupancy_rate` (REAL NOT NULL)
- `adr` (REAL NOT NULL)
- `revpar` (REAL NOT NULL)
- `revenue_monthly` (REAL NOT NULL)
- `demand_score` (INTEGER NOT NULL)
- `demand_level` (TEXT NOT NULL)
- `pricing_status` (TEXT NOT NULL)
- `rating` (REAL NOT NULL)
- `currency` (TEXT DEFAULT 'INR')
- `currency_symbol` (TEXT DEFAULT '₹')
- `exchange_rate_usd` (REAL DEFAULT 0.012)
- `image_url` (TEXT)
- `description` (TEXT)

### 4. `room_types`
- `id` (TEXT PRIMARY KEY)
- `hotel_id` (TEXT NOT NULL)
- `name` (TEXT NOT NULL)
- `category` (TEXT NOT NULL)
- `base_price` (REAL NOT NULL)
- `current_price` (REAL NOT NULL)
- `recommended_price` (REAL NOT NULL)
- `ai_adjustment_percent` (REAL NOT NULL)
- `demand_level` (TEXT NOT NULL)
- `competitor_avg_price` (REAL NOT NULL)
- `driver_reason` (TEXT)
- `strategy_alert` (TEXT)
- `total_inventory` (INTEGER NOT NULL)
- `available_rooms` (INTEGER NOT NULL)
- `occupied_rooms` (INTEGER NOT NULL)
- `occupancy_percent` (REAL NOT NULL)
- `revpar` (REAL NOT NULL)
- `price_elasticity` (REAL NOT NULL)
- `last_updated` (TEXT NOT NULL)
- FOREIGN KEY (`hotel_id`) REFERENCES `hotels` (`id`) ON DELETE CASCADE

### 5. `demand_forecasts`
- `id` (TEXT PRIMARY KEY)
- `hotel_id` (TEXT NOT NULL)
- `date` (TEXT NOT NULL)
- `day_name` (TEXT NOT NULL)
- `date_label` (TEXT NOT NULL)
- `recommended_price` (REAL NOT NULL)
- `current_occupancy` (REAL NOT NULL)
- `predicted_demand` (REAL NOT NULL)
- `demand_level` (TEXT NOT NULL)
- `local_events` (TEXT) -- JSON array
- `event_impact_percent` (REAL NOT NULL)
- `confidence_score` (REAL NOT NULL)
- `strategy_note` (TEXT)
- FOREIGN KEY (`hotel_id`) REFERENCES `hotels` (`id`) ON DELETE CASCADE

### 6. `competitor_properties`
- `id` (TEXT PRIMARY KEY)
- `hotel_id` (TEXT NOT NULL)
- `name` (TEXT NOT NULL)
- `category` (TEXT NOT NULL)
- `distance_km` (REAL NOT NULL)
- `standard_rate` (REAL NOT NULL)
- `deluxe_rate` (REAL NOT NULL)
- `suite_rate` (REAL NOT NULL)
- `estimated_occupancy` (REAL NOT NULL)
- `rate_change_vs_yesterday` (REAL NOT NULL)
- `parity_violation` (TEXT) -- JSON object
- FOREIGN KEY (`hotel_id`) REFERENCES `hotels` (`id`) ON DELETE CASCADE

### 7. `bookings`
- `id` (TEXT PRIMARY KEY)
- `hotel_id` (TEXT NOT NULL)
- `booking_ref` (TEXT NOT NULL)
- `guest_name` (TEXT NOT NULL)
- `guest_cohort` (TEXT NOT NULL)
- `room_type_name` (TEXT NOT NULL)
- `check_in` (TEXT NOT NULL)
- `check_out` (TEXT NOT NULL)
- `nights` (INTEGER NOT NULL)
- `channel` (TEXT NOT NULL)
- `rate_per_night` (REAL NOT NULL)
- `total_amount` (REAL NOT NULL)
- `status` (TEXT NOT NULL)
- FOREIGN KEY (`hotel_id`) REFERENCES `hotels` (`id`) ON DELETE CASCADE

### 8. `revenue_tasks`
- `id` (TEXT PRIMARY KEY)
- `hotel_id` (TEXT NOT NULL)
- `title` (TEXT NOT NULL)
- `description` (TEXT NOT NULL)
- `priority` (TEXT NOT NULL)
- `category` (TEXT NOT NULL)
- `completed` (INTEGER DEFAULT 0)
- `estimated_revenue_impact` (TEXT)
- `created_at` (TEXT NOT NULL)
- `completed_at` (TEXT)
- FOREIGN KEY (`hotel_id`) REFERENCES `hotels` (`id`) ON DELETE CASCADE

## Indexes
- `idx_users_email` ON `users`(`email`)
- `idx_sessions_token` ON `sessions`(`token`)
- `idx_room_types_hotel` ON `room_types`(`hotel_id`)
- `idx_bookings_hotel` ON `bookings`(`hotel_id`)
- `idx_tasks_hotel` ON `tasks`(`hotel_id`)
