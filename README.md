# Regular Mind & Body

A 2-minute nervous system regulation app featuring Olive, a character-driven habit companion offering daily surprise resets, emotional tracking tools, and premium enhancements.

## Project Structure

```
regular-mind-body-app/
├── mobile/          # Flutter app (iOS & Android)
├── backend/         # Node.js Express API
└── admin/           # React Native admin panel
```

## Features

### Core Features
- **Daily "Surprise Me" Reset**: 2-minute randomized calming experiences
- **Olive Companion System**: Growth-based streak system with visual plant progression
- **Habit Tracking**: Daily tasks that contribute to streak and Olive's growth
- **Mood Tracking**: Emoji-style mood scale with trend visualization
- **Micro Journal**: 30-60 second encrypted journal entries
- **Breathing Tool**: Visual-paced breathing with sound cues
- **Wellness Tracking**: Water intake, sleep, and exercise logging

### Reset Types
- Olive's Guided Video
- Breathing Pace Tool
- Light Stretch Video
- Visual Calming Scenes

### Subscription Tiers

**Free Tier:**
- Breathing Tool only
- Basic streak functionality
- Limited Olive growth

**Premium Tier:**
- All reset types
- All wellbeing tools
- Advanced streak growth
- Custom Olive themes
- Premium soundscapes

## Tech Stack

### Mobile App (Flutter)
- Stacked Architecture for MVVM pattern
- Hive & Secure Storage for local data
- Dio for networking
- Firebase for analytics and notifications
- RevenueCat for subscriptions

### Backend (Node.js)
- Express.js framework
- MongoDB with Mongoose
- JWT authentication
- End-to-end encryption support

### Admin Panel (React Native)
- Expo managed workflow
- React Navigation
- Dashboard analytics
- User management
- Content management

## Getting Started

### Prerequisites
- Flutter SDK (>=3.0.0)
- Node.js (>=18.0.0)
- MongoDB
- Expo CLI

### Mobile App Setup

```bash
cd mobile
flutter pub get
flutter run
```

### Backend Setup

```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your configuration
npm run dev
```

### Admin Panel Setup

```bash
cd admin
npm install
expo start
```

## API Endpoints

### Authentication
- POST `/api/auth/register` - Register with email
- POST `/api/auth/login` - Login with email
- POST `/api/auth/anonymous` - Anonymous login
- GET `/api/auth/me` - Get current user

### Streaks
- GET `/api/streaks/current` - Get current streak
- POST `/api/streaks/complete` - Complete daily reset
- GET `/api/streaks/history` - Get streak history

### Resets
- GET `/api/resets/surprise` - Get surprise reset
- GET `/api/resets/type/:type` - Get reset by type
- POST `/api/resets/:id/complete` - Complete reset

### Moods
- POST `/api/moods` - Save mood entry
- GET `/api/moods/today` - Get today's mood
- GET `/api/moods/history` - Get mood history

### Journals
- POST `/api/journals` - Save journal entry
- GET `/api/journals/today` - Get today's journal
- GET `/api/journals/history` - Get journal history

## Privacy & Security

- End-to-end encryption for journals and mood logs
- No third-party data sharing
- Optional local-only storage
- One-tap data deletion
- Anonymous mode support

## License

MIT License
