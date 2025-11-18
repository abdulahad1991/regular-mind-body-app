# Regular Mind & Body - Backend API

Node.js/Express REST API with PostgreSQL database.

## Setup

```bash
# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Edit .env with your configuration
nano .env

# Start development server
npm run dev
```

## Database

```bash
# Create database
createdb regular_mind_body

# Run migrations
npm run migrate

# Seed initial data
npm run seed
```

## API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register new user |
| POST | /api/auth/login | Login |
| POST | /api/auth/anonymous | Anonymous login |
| GET | /api/auth/me | Get current user |
| POST | /api/auth/refresh | Refresh token |

### Users
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/users/profile | Get profile |
| PUT | /api/users/profile | Update profile |
| PUT | /api/users/preferences | Update preferences |
| DELETE | /api/users/account | Delete account |

### Streaks
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/streaks/current | Get current streak |
| POST | /api/streaks/complete | Record completion |
| GET | /api/streaks/history | Get history |

### Activities
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/activities | List activities |
| GET | /api/activities/:id | Get activity |
| POST | /api/activities/:id/complete | Mark completed |

### Journal
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/journal | List entries |
| POST | /api/journal | Create entry |
| DELETE | /api/journal/:id | Delete entry |

### Mood
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/mood | Get history |
| POST | /api/mood | Record mood |
| GET | /api/mood/stats | Get statistics |

### Olive
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/olive/state | Get state |
| POST | /api/olive/grow | Record growth |

### Subscriptions
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/subscriptions/status | Get status |
| POST | /api/subscriptions/verify | Verify purchase |
| POST | /api/subscriptions/restore | Restore purchases |

## Project Structure

```
src/
├── config/          # Configuration files
├── controllers/     # Route handlers
├── database/
│   ├── migrations/  # Sequelize migrations
│   └── seeders/     # Database seeders
├── middleware/      # Express middleware
├── models/          # Sequelize models
├── routes/          # API routes
├── utils/           # Utility functions
└── server.js        # Entry point
```

## Security

- JWT authentication
- Password hashing (bcrypt)
- Journal encryption (AES-256-CBC)
- Rate limiting
- CORS protection
- Helmet security headers

## Testing

```bash
npm test
```
