# Badminton Training Manager - Backend API

## Overview
RESTful API backend for the Badminton Training Manager application, built with Node.js, Express, and MongoDB.

## Features
- ✅ User authentication and authorization (JWT)
- ✅ Complete CRUD operations for users, drills, exercises, sessions, and matches
- ✅ Calendar management for tracking training sessions
- ✅ Analytics endpoints for performance metrics
- ✅ MongoDB database integration
- ✅ Input validation and error handling
- ✅ Modular and maintainable code structure

## Technology Stack
- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB with Mongoose ODM
- **Authentication:** JWT (JSON Web Tokens)
- **Validation:** Express Validator
- **Security:** bcryptjs for password hashing
- **Logging:** Morgan

## Project Structure
```
exercise-drill-manager-backend/
├── src/
│   ├── config/
│   │   └── database.js          # MongoDB connection
│   ├── models/
│   │   ├── User.js              # User schema
│   │   ├── Drill.js             # Drill schema
│   │   ├── Exercise.js          # Exercise schema
│   │   ├── Session.js           # Session schema
│   │   └── Match.js             # Match schema
│   ├── controllers/
│   │   ├── authController.js    # Authentication logic
│   │   ├── userController.js    # User CRUD
│   │   ├── drillController.js   # Drill CRUD
│   │   ├── exerciseController.js # Exercise CRUD
│   │   ├── sessionController.js # Session CRUD
│   │   ├── matchController.js   # Match CRUD
│   │   └── analyticsController.js # Analytics logic
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── userRoutes.js
│   │   ├── drillRoutes.js
│   │   ├── exerciseRoutes.js
│   │   ├── sessionRoutes.js
│   │   ├── matchRoutes.js
│   │   └── analyticsRoutes.js
│   ├── middleware/
│   │   ├── auth.js              # JWT authentication
│   │   ├── errorHandler.js      # Global error handler
│   │   └── validators.js        # Validation middleware
│   └── scripts/
│       └── seedData.js          # Database seeding script
├── server.js                    # Express app entry point
├── .env                         # Environment variables
├── .gitignore
├── package.json
└── README.md
```

## Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB Atlas account or local MongoDB instance
- npm or yarn

### Steps

1. **Navigate to backend directory:**
   ```bash
   cd exercise-drill-manager-backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables:**
   
   The `.env` file is already configured with your MongoDB connection string. Update if needed:
   ```env
   MONGODB_URI=your-connection-string
   DB_NAME=badminton_training
   PORT=5000
   NODE_ENV=development
   JWT_SECRET=your-secret-key
   JWT_EXPIRE=30d
   FRONTEND_URL=http://localhost:3000
   ```

4. **Seed the database (optional):**
   ```bash
   npm run seed
   ```

5. **Start the server:**
   
   Development mode (with nodemon):
   ```bash
   npm run dev
   ```
   
   Production mode:
   ```bash
   npm start
   ```

6. **Verify server is running:**
   ```bash
   curl http://localhost:5000/health
   ```

## API Endpoints

### Authentication Routes
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/auth/register` | Register new user | No |
| POST | `/api/auth/login` | Login user | No |
| GET | `/api/auth/me` | Get current user | Yes |
| PUT | `/api/auth/updateprofile` | Update user profile | Yes |

### User Routes (Admin Only)
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/users` | Get all users | Yes (Admin) |
| GET | `/api/users/:id` | Get single user | Yes (Admin) |
| PUT | `/api/users/:id` | Update user | Yes (Admin) |
| DELETE | `/api/users/:id` | Delete user | Yes (Admin) |

### Drill Routes
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/drills` | Get all drills | No |
| GET | `/api/drills/:id` | Get single drill | No |
| GET | `/api/drills/types` | Get drill types | No |
| POST | `/api/drills` | Create drill | Yes (Admin) |
| PUT | `/api/drills/:id` | Update drill | Yes (Admin) |
| DELETE | `/api/drills/:id` | Delete drill | Yes (Admin) |

**Query Parameters for GET /api/drills:**
- `type` - Filter by drill type
- `difficulty` - Filter by difficulty level
- `day` - Filter by day of week
- `search` - Text search in name/description

### Exercise Routes
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/exercises` | Get all exercises | No |
| GET | `/api/exercises/:id` | Get single exercise | No |
| GET | `/api/exercises/categories` | Get exercise categories | No |
| POST | `/api/exercises` | Create exercise | Yes (Admin) |
| PUT | `/api/exercises/:id` | Update exercise | Yes (Admin) |
| DELETE | `/api/exercises/:id` | Delete exercise | Yes (Admin) |

**Query Parameters for GET /api/exercises:**
- `category` - Filter by category (Cardio, Strength, Flexibility)
- `difficulty` - Filter by difficulty level
- `search` - Text search

### Session Routes
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/sessions` | Get user's sessions | Yes |
| GET | `/api/sessions/:id` | Get single session | Yes |
| GET | `/api/sessions/calendar` | Get calendar sessions | Yes |
| POST | `/api/sessions` | Create session | Yes |
| PUT | `/api/sessions/:id` | Update session | Yes |
| DELETE | `/api/sessions/:id` | Delete session | Yes |

**Query Parameters:**
- `startDate` & `endDate` - Date range filter
- `sessionType` - Filter by session type (on-court, fitness)
- `day` - Filter by day of week
- `month` & `year` - For calendar view

### Match Routes
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/matches` | Get user's matches | Yes |
| GET | `/api/matches/:id` | Get single match | Yes |
| POST | `/api/matches` | Create match | Yes |
| PUT | `/api/matches/:id` | Update match | Yes |
| DELETE | `/api/matches/:id` | Delete match | Yes |

**Query Parameters:**
- `startDate` & `endDate` - Date range filter
- `matchType` - Filter by match type (Singles, Doubles)
- `result` - Filter by result (Win, Loss, Draw)

### Analytics Routes
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/analytics` | Get user analytics | Yes |
| GET | `/api/analytics/progress` | Get progress over time | Yes |
| GET | `/api/analytics/recent` | Get recent activity | Yes |
| GET | `/api/analytics/bests` | Get personal bests | Yes |

**Query Parameters:**
- `startDate` & `endDate` - Date range filter
- `period` - Number of days (for progress)
- `limit` - Number of records (for recent activity)

## Request/Response Examples

### Register User
```bash
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "profile": {
    "age": 25,
    "skillLevel": "intermediate"
  }
}
```

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "_id": "...",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user",
    "profile": {...},
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

### Create Session
```bash
POST /api/sessions
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json

{
  "date": "2025-11-21",
  "day": "Thursday",
  "sessionType": "on-court",
  "drillType": "Singles Practice",
  "duration": 60,
  "players": ["Player 1", "Player 2"],
  "exercises": [
    {
      "name": "Push-ups",
      "category": "Strength",
      "sets": 3,
      "reps": 15
    }
  ]
}
```

### Get Analytics
```bash
GET /api/analytics?startDate=2025-11-01&endDate=2025-11-30
Authorization: Bearer YOUR_JWT_TOKEN
```

**Response:**
```json
{
  "success": true,
  "data": {
    "overview": {
      "totalSessions": 25,
      "onCourtSessions": 15,
      "fitnessSessions": 10,
      "totalDuration": 1500,
      "averageDuration": "60.00",
      "totalMatches": 5,
      "wins": 3,
      "losses": 2,
      "winRate": "60.00%"
    },
    "drillTypeBreakdown": {...},
    "exerciseCategoryBreakdown": {...},
    "matchTypeBreakdown": {...},
    "sessionsPerWeek": {...},
    "activeDays": {...}
  }
}
```

## Authentication

The API uses JWT (JSON Web Tokens) for authentication. Include the token in the Authorization header:

```
Authorization: Bearer YOUR_JWT_TOKEN
```

Tokens are returned upon successful registration or login and expire after 30 days by default.

## Error Handling

All endpoints return standardized error responses:

```json
{
  "success": false,
  "message": "Error description",
  "errors": [] // For validation errors
}
```

**HTTP Status Codes:**
- 200 - Success
- 201 - Created
- 400 - Bad Request / Validation Error
- 401 - Unauthorized
- 403 - Forbidden
- 404 - Not Found
- 500 - Server Error

## Database Models

### User Model
- Basic info: name, email, password (hashed)
- Profile: age, gender, skill level, preferred hand, goals
- Authentication: JWT tokens
- Role-based access (user/admin)

### Drill Model
- Name, type, description
- Difficulty level
- Duration range
- Days of week
- Required equipment and players

### Exercise Model
- Name, category, description
- Muscle groups targeted
- Default sets/reps
- Instructions and benefits
- Calorie estimation

### Session Model
- User reference
- Date and day
- Session type (on-court/fitness)
- Drill details (for on-court)
- Exercises performed
- Notes and ratings

### Match Model
- User reference
- Date, match type (Singles/Doubles)
- Opponent and partner info
- Score and result
- Duration and location
- Performance notes

## Security Features

- ✅ Password hashing with bcrypt
- ✅ JWT authentication
- ✅ Role-based authorization
- ✅ Input validation and sanitization
- ✅ MongoDB injection protection
- ✅ CORS configuration
- ✅ Error handling without exposing sensitive data

## Development Tips

### Testing with Postman/Thunder Client
1. Register a new user to get JWT token
2. Use token in Authorization header for protected routes
3. Test CRUD operations for each resource

### Seed Database
Run `npm run seed` to populate database with sample drills and exercises.

### Monitor Logs
Development mode includes Morgan logging for all HTTP requests.

## Deployment

### Environment Variables for Production
Update `.env` for production:
```env
NODE_ENV=production
JWT_SECRET=<strong-random-secret>
MONGODB_URI=<production-mongodb-uri>
FRONTEND_URL=<production-frontend-url>
```

### Deploy Options
- **Heroku:** Add Procfile with `web: node server.js`
- **AWS EC2:** Use PM2 for process management
- **Vercel/Netlify:** Deploy as serverless functions
- **Railway:** Direct Git integration

## Troubleshooting

### Connection Issues
- Verify MongoDB connection string
- Check network access in MongoDB Atlas
- Ensure correct database name

### Authentication Errors
- Verify JWT_SECRET in .env
- Check token expiration
- Ensure Bearer token format

### Validation Errors
- Check request body format
- Verify required fields
- Review error messages in response

## License
ISC

## Support
For issues or questions, please create an issue in the repository.
