# API CONTRACT

## 1. Authentication
### POST `/api/auth/login`
- **Auth**: Public
- **Request**: `{ email: string, password: string }`
- **Response 200**: `{ success: true, message: string, token: string, user: UserObject }`
- **Error 401**: `{ success: false, message: string, code: "AUTHENTICATION_FAILED" }`

### POST `/api/auth/register`
- **Auth**: Public
- **Request**: `{ email: string, password: string, name: string, role?: string, hotelName?: string }`
- **Response 201**: `{ success: true, message: string, token: string, user: UserObject }`

### POST `/api/auth/google`
- **Auth**: Public
- **Request**: `{ googleToken?: string, email: string, name?: string, avatarUrl?: string }`
- **Response 200**: `{ success: true, message: string, token: string, user: UserObject }`

### GET `/api/auth/me`
- **Auth**: Bearer Token
- **Response 200**: `{ success: true, user: UserObject }`

### POST `/api/auth/logout`
- **Auth**: Bearer Token
- **Response 200**: `{ success: true, message: string }`

## 2. AI Intelligence
### POST `/api/ai/chat`
- **Auth**: Public / Optional Bearer
- **Request**: `{ message: string, context?: object }`
- **Response 200**: `{ success: true, reply: string, source: string }`

### POST `/api/ai/analyze-room`
- **Auth**: Public / Optional Bearer
- **Request**: `{ room: object, kpis: object }`
- **Response 200**: `{ success: true, analysis: string }`

## 3. Hotels & Metrics (v1)
### GET `/api/v1/hotels`
- **Auth**: Bearer Token
- **Response 200**: `{ success: true, data: HotelProperty[] }`

### GET `/api/v1/hotels/:id/kpis`
- **Auth**: Bearer Token
- **Response 200**: `{ success: true, data: RevenueKPIs }`

## 4. Rooms & Dynamic Pricing (v1)
### GET `/api/v1/hotels/:id/rooms`
- **Auth**: Bearer Token
- **Response 200**: `{ success: true, data: RoomTypeData[] }`

### POST `/api/v1/hotels/:id/rooms/:roomId/apply-price`
- **Auth**: Bearer Token (Roles: owner, revenue_manager, admin)
- **Response 200**: `{ success: true, message: string, data: RoomTypeData }`

### POST `/api/v1/hotels/:id/rooms/apply-all`
- **Auth**: Bearer Token (Roles: owner, revenue_manager, admin)
- **Response 200**: `{ success: true, message: string, data: RoomTypeData[] }`

## 5. Forecast, Competitors, Bookings & Tasks (v1)
### GET `/api/v1/hotels/:id/forecast`
- **Response 200**: `{ success: true, data: DemandForecastDay[] }`

### GET `/api/v1/hotels/:id/competitors`
- **Response 200**: `{ success: true, data: CompetitorProperty[] }`

### GET `/api/v1/hotels/:id/bookings`
- **Response 200**: `{ success: true, data: BookingRecord[] }`

### GET `/api/v1/hotels/:id/tasks`
- **Response 200**: `{ success: true, data: RevenueTask[] }`

### POST `/api/v1/hotels/:id/tasks`
- **Request**: `{ title, description, priority, category, estimatedRevenueImpact? }`
- **Response 201**: `{ success: true, data: RevenueTask }`

### PATCH `/api/v1/hotels/:id/tasks/:taskId`
- **Request**: `{ completed: boolean }`
- **Response 200**: `{ success: true, data: RevenueTask }`
