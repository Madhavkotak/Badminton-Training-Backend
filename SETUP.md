# Backend Setup Guide - IMPORTANT

## ⚠️ MongoDB Atlas Configuration Required

Your backend is fully built, but you need to configure MongoDB Atlas network access before it can connect.

### Step 1: Whitelist Your IP Address in MongoDB Atlas

1. **Go to MongoDB Atlas:** https://cloud.mongodb.com/
2. **Login** with your credentials
3. **Select your cluster:** BadmintonTraining
4. **Click "Network Access"** in the left sidebar (under Security)
5. **Click "Add IP Address"** button
6. **Choose one option:**
   - **Option A (Recommended for development):** Click "Allow Access from Anywhere" (0.0.0.0/0)
   - **Option B (More secure):** Click "Add Current IP Address" to only allow your current IP
7. **Click "Confirm"**
8. **Wait 1-2 minutes** for changes to take effect

### Step 2: Start the Backend Server

Once MongoDB access is configured, run:

```bash
cd C:\Users\madhav_kotak\Frontend\exercise-drill-manager-backend
npm run dev
```

### Step 3: Seed the Database (First Time Only)

After the server connects successfully, seed the database with initial data:

```bash
npm run seed
```

This will populate your database with:
- ✅ 6 predefined drills (Singles Practice, Doubles Practice, Footwork, etc.)
- ✅ 12 fitness exercises (Push-ups, Squats, Burpees, etc.)

### Step 4: Test the API

Test the health endpoint:
```bash
curl http://localhost:5000/health
```

Or open in browser: http://localhost:5000/health

## Quick Start Commands

```bash
# Install dependencies (already done)
npm install

# Seed database with initial data
npm run seed

# Start development server with auto-reload
npm run dev

# Start production server
npm start
```

## Testing the API

### 1. Register a User
```bash
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "name": "Test User",
  "email": "test@example.com",
  "password": "password123"
}
```

### 2. Login
```bash
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "email": "test@example.com",
  "password": "password123"
}
```

Copy the `token` from the response and use it in the Authorization header for protected routes:

### 3. Get Drills (Public)
```bash
GET http://localhost:5000/api/drills
```

### 4. Create Session (Protected)
```bash
POST http://localhost:5000/api/sessions
Authorization: Bearer YOUR_TOKEN_HERE
Content-Type: application/json

{
  "date": "2025-11-21",
  "day": "Thursday",
  "sessionType": "on-court",
  "drillType": "Singles Practice",
  "duration": 60,
  "players": ["Player 1"]
}
```

### 5. Get Analytics (Protected)
```bash
GET http://localhost:5000/api/analytics
Authorization: Bearer YOUR_TOKEN_HERE
```

## Environment Variables

The `.env` file is already configured. If you need to change settings:

```env
# MongoDB Connection
MONGODB_URI=mongodb+srv://kotakmadhav94_db_user:ckGtpk1lXn6lkdUv@badmintontraining.taoq4ps.mongodb.net/?appName=BadmintonTraining
DB_NAME=badminton_training

# Server Configuration
PORT=5000
NODE_ENV=development

# JWT Configuration (Change in production!)
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRE=30d

# CORS Configuration
FRONTEND_URL=http://localhost:3000
```

## Common Issues & Solutions

### Issue: "Could not connect to any servers in your MongoDB Atlas cluster"
**Solution:** Whitelist your IP address in MongoDB Atlas Network Access (see Step 1 above)

### Issue: "Port 5000 already in use"
**Solution:** Change PORT in `.env` file or kill the process using port 5000

### Issue: "JWT token invalid"
**Solution:** Make sure you're sending the token in the format: `Authorization: Bearer YOUR_TOKEN`

### Issue: "Validation error"
**Solution:** Check the API documentation in README.md for required fields

## API Testing Tools

Use any of these tools to test the API:
- **VS Code Thunder Client** (Recommended - already in VS Code)
- **Postman** (https://www.postman.com/)
- **Insomnia** (https://insomnia.rest/)
- **cURL** (command line)

## Backend is Ready! ✅

Your complete backend includes:

### ✅ Models (6 total)
- User (with authentication)
- Drill (badminton drills)
- Exercise (fitness exercises)
- Session (training sessions)
- Match (game records)

### ✅ Controllers (7 total)
- Authentication (register, login, profile)
- Users (CRUD for admins)
- Drills (CRUD)
- Exercises (CRUD)
- Sessions (CRUD + calendar)
- Matches (CRUD)
- Analytics (statistics & progress)

### ✅ Routes (7 total)
- `/api/auth/*` - Authentication
- `/api/users/*` - User management
- `/api/drills/*` - Drills
- `/api/exercises/*` - Exercises
- `/api/sessions/*` - Training sessions
- `/api/matches/*` - Matches
- `/api/analytics/*` - Analytics

### ✅ Middleware
- JWT authentication
- Role-based authorization
- Input validation
- Error handling
- Request logging

### ✅ Security Features
- Password hashing (bcrypt)
- JWT tokens
- CORS configuration
- Input validation
- MongoDB injection protection

## Next Steps

1. **Configure MongoDB Atlas** (Step 1 above) ⚠️ REQUIRED
2. **Start the server:** `npm run dev`
3. **Seed the database:** `npm run seed`
4. **Test with Thunder Client** in VS Code
5. **Connect your React frontend** to http://localhost:5000

## Connecting Frontend to Backend

In your React app, update API calls to use:
```javascript
const API_BASE_URL = 'http://localhost:5000/api';

// Example: Login
const response = await fetch(`${API_BASE_URL}/auth/login`, {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({ email, password }),
});

// Example: Get sessions (with auth)
const response = await fetch(`${API_BASE_URL}/sessions`, {
  headers: {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json',
  },
});
```

## Documentation

Full API documentation is available in `README.md` with:
- All endpoint details
- Request/response examples
- Authentication guide
- Error handling
- Deployment instructions

---

**Status:** Backend is complete and ready to use! Just configure MongoDB Atlas network access and start the server. 🚀
