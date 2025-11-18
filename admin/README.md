# Regular Mind & Body - Admin Dashboard

React admin dashboard for managing the application.

## Setup

```bash
# Install dependencies
npm install

# Start development server
npm run dev
# Opens at http://localhost:3001

# Build for production
npm run build
```

## Features

- **Dashboard** - Overview stats and charts
- **Users** - User management and search
- **Activities** - Content management
- **Subscriptions** - Revenue and subscription tracking
- **Analytics** - Engagement and retention metrics
- **Settings** - App configuration

## Tech Stack

- **React 18** with TypeScript
- **Vite** for build tooling
- **TanStack Query** for server state
- **Zustand** for client state
- **Tailwind CSS** for styling
- **Recharts** for data visualization
- **Lucide** for icons

## Project Structure

```
src/
├── components/      # Shared components
├── lib/            # API client and utilities
├── pages/          # Page components
├── stores/         # Zustand stores
├── main.tsx        # Entry point
└── App.tsx         # Root component
```

## API Proxy

Development server proxies `/api` requests to `http://localhost:3000`

Configure in `vite.config.ts`:

```typescript
server: {
  proxy: {
    '/api': {
      target: 'http://localhost:3000',
      changeOrigin: true,
    },
  },
}
```

## Authentication

Admin authentication is handled through JWT tokens stored in localStorage via Zustand persist middleware.

## Building

```bash
npm run build
```

Output is generated in `dist/` directory.
