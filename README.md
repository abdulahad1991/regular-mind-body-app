# Regular Mind & Body

A 2-minute daily nervous system regulation app featuring Olive, a character-driven habit companion, offering daily surprise resets, emotional tracking tools, and optional premium enhancements.

## Project Structure

```
regular-mind-body-app/
├── mobile/          # Flutter app with Stacked architecture
├── backend/         # Node.js/Express API server
├── admin/           # React admin dashboard
└── database/        # PostgreSQL schema and seeds
```

## Features

### Core Experience
- **Daily "Surprise Me" Reset** - 2-minute randomized calming activities
- **Olive Companion** - Gentle guide that grows with your streak
- **Streak Tracking** - Visual plant/tree growth system
- **Daily Tasks** - Small tests to maintain engagement

### Well-being Tools
- Breathing exercises
- Mini stretches
- Calming scenes with ambient sounds
- Olive-guided grounding
- Micro journaling
- Mood tracking
- Mindful mini-games

### Subscription Model
- **Free Tier**: Breathing activities only
- **Premium Tier**: Full access to all features and exclusive content

## Tech Stack

### Mobile App (Flutter)
- Stacked Architecture for MVVM pattern
- Provider/Riverpod for state management
- Dio for HTTP requests
- Hive for local storage
- Lottie for animations

### Backend (Node.js)
- Express.js
- Sequelize ORM
- PostgreSQL database
- JWT authentication
- bcrypt for password hashing
- End-to-end encryption for journals

### Admin Dashboard (React)
- Vite + TypeScript
- TanStack Query for data fetching
- Zustand for state management
- Tailwind CSS
- Recharts for analytics

## Getting Started

### Prerequisites
- Node.js 18+
- PostgreSQL 14+
- Flutter 3.0+

### Backend Setup

```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your database credentials
npm run dev
```

### Database Setup

```bash
# Create database
createdb regular_mind_body

# Run schema
psql -d regular_mind_body -f database/schema.sql

# Seed data
psql -d regular_mind_body -f database/seed.sql
```

### Admin Dashboard Setup

```bash
cd admin
npm install
npm run dev
# Opens at http://localhost:3001
```

### Mobile App Setup

```bash
cd mobile
flutter pub get
flutter run
```

## API Documentation

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login with credentials
- `POST /api/auth/anonymous` - Anonymous login
- `GET /api/auth/me` - Get current user

### Streaks
- `GET /api/streaks/current` - Get current streak
- `POST /api/streaks/complete` - Record completion
- `GET /api/streaks/history` - Get completion history

### Activities
- `GET /api/activities` - List all activities
- `POST /api/activities/:id/complete` - Mark activity completed

### Journal
- `GET /api/journal` - List journal entries
- `POST /api/journal` - Create entry (encrypted)
- `DELETE /api/journal/:id` - Delete entry

### Mood
- `GET /api/mood` - Get mood history
- `POST /api/mood` - Record mood

### Olive
- `GET /api/olive/state` - Get Olive's current state
- `POST /api/olive/grow` - Record growth

## Environment Variables

### Backend (.env)
```
NODE_ENV=development
PORT=3000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=regular_mind_body
DB_USER=postgres
DB_PASSWORD=your_password
JWT_SECRET=your_jwt_secret
ENCRYPTION_KEY=32_character_key_for_journals
```

## Security Features

- End-to-end encryption for journal entries
- JWT authentication with refresh tokens
- Password hashing with bcrypt
- Rate limiting
- CORS protection
- Helmet security headers

## Privacy

- No third-party data sharing
- Optional anonymous mode
- Local-only storage option
- One-tap data deletion
- GDPR compliant data export

## License

Proprietary - All rights reserved

## Support

For support, email support@regularmind.app
