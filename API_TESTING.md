# API Testing Examples - Copy & Paste Ready

Use these examples with Thunder Client (VS Code), Postman, or cURL.

## Base URL
```
http://localhost:5000/api
```

---

## 🔐 Authentication Endpoints

### 1. Register User
```http
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "profile": {
    "age": 25,
    "gender": "male",
    "skillLevel": "intermediate",
    "preferredHand": "right"
  }
}
```

### 2. Login User
```http
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response includes token - save it for protected endpoints!**

### 3. Get Current User Profile
```http
GET http://localhost:5000/api/auth/me
Authorization: Bearer YOUR_TOKEN_HERE
```

### 4. Update Profile
```http
PUT http://localhost:5000/api/auth/updateprofile
Authorization: Bearer YOUR_TOKEN_HERE
Content-Type: application/json

{
  "name": "John Updated",
  "profile": {
    "age": 26,
    "skillLevel": "advanced"
  }
}
```

---

## 🏸 Drill Endpoints

### 5. Get All Drills (Public)
```http
GET http://localhost:5000/api/drills
```

### 6. Get Drills by Type
```http
GET http://localhost:5000/api/drills?type=Singles Practice
```

### 7. Get Drills by Difficulty
```http
GET http://localhost:5000/api/drills?difficulty=intermediate
```

### 8. Search Drills
```http
GET http://localhost:5000/api/drills?search=footwork
```

### 9. Get Single Drill
```http
GET http://localhost:5000/api/drills/DRILL_ID_HERE
```

### 10. Get Drill Types
```http
GET http://localhost:5000/api/drills/types
```

---

## 💪 Exercise Endpoints

### 11. Get All Exercises (Public)
```http
GET http://localhost:5000/api/exercises
```

### 12. Get Exercises by Category
```http
GET http://localhost:5000/api/exercises?category=Cardio
```

### 13. Get Exercise Categories
```http
GET http://localhost:5000/api/exercises/categories
```

### 14. Get Single Exercise
```http
GET http://localhost:5000/api/exercises/EXERCISE_ID_HERE
```

---

## 🏋️ Session Endpoints (Protected)

### 15. Create On-Court Session
```http
POST http://localhost:5000/api/sessions
Authorization: Bearer YOUR_TOKEN_HERE
Content-Type: application/json

{
  "date": "2025-11-21",
  "day": "Thursday",
  "sessionType": "on-court",
  "drillType": "Singles Practice",
  "duration": 60,
  "players": ["Player 1", "Player 2"],
  "notes": "Great session, focused on court coverage"
}
```

### 16. Create Fitness Session
```http
POST http://localhost:5000/api/sessions
Authorization: Bearer YOUR_TOKEN_HERE
Content-Type: application/json

{
  "date": "2025-11-21",
  "day": "Thursday",
  "sessionType": "fitness",
  "exercises": [
    {
      "name": "Push-ups",
      "category": "Strength",
      "sets": 3,
      "reps": 15,
      "weights": null,
      "duration": null
    },
    {
      "name": "Squats",
      "category": "Strength",
      "sets": 3,
      "reps": 20,
      "weights": null,
      "duration": null
    }
  ]
}
```

### 17. Create Combined Session (On-Court + Fitness)
```http
POST http://localhost:5000/api/sessions
Authorization: Bearer YOUR_TOKEN_HERE
Content-Type: application/json

{
  "date": "2025-11-21",
  "day": "Thursday",
  "sessionType": "on-court",
  "drillType": "Doubles Practice",
  "duration": 45,
  "players": ["Player 1", "Player 2", "Player 3"],
  "exercises": [
    {
      "name": "Burpees",
      "category": "Cardio",
      "sets": 3,
      "reps": 10
    }
  ]
}
```

### 18. Get All Sessions
```http
GET http://localhost:5000/api/sessions
Authorization: Bearer YOUR_TOKEN_HERE
```

### 19. Get Sessions by Date Range
```http
GET http://localhost:5000/api/sessions?startDate=2025-11-01&endDate=2025-11-30
Authorization: Bearer YOUR_TOKEN_HERE
```

### 20. Get Sessions by Type
```http
GET http://localhost:5000/api/sessions?sessionType=on-court
Authorization: Bearer YOUR_TOKEN_HERE
```

### 21. Get Calendar Sessions
```http
GET http://localhost:5000/api/sessions/calendar?month=11&year=2025
Authorization: Bearer YOUR_TOKEN_HERE
```

### 22. Get Single Session
```http
GET http://localhost:5000/api/sessions/SESSION_ID_HERE
Authorization: Bearer YOUR_TOKEN_HERE
```

### 23. Update Session
```http
PUT http://localhost:5000/api/sessions/SESSION_ID_HERE
Authorization: Bearer YOUR_TOKEN_HERE
Content-Type: application/json

{
  "duration": 75,
  "rating": 5,
  "notes": "Updated session - excellent performance"
}
```

### 24. Delete Session
```http
DELETE http://localhost:5000/api/sessions/SESSION_ID_HERE
Authorization: Bearer YOUR_TOKEN_HERE
```

---

## 🎾 Match Endpoints (Protected)

### 25. Create Singles Match
```http
POST http://localhost:5000/api/matches
Authorization: Bearer YOUR_TOKEN_HERE
Content-Type: application/json

{
  "date": "2025-11-21",
  "matchType": "Singles",
  "opponent": "John Smith",
  "result": "Win",
  "score": {
    "player1Set1": 21,
    "player2Set1": 18,
    "player1Set2": 21,
    "player2Set2": 15
  },
  "duration": 45,
  "location": "City Sports Center",
  "notes": "Great match, improved my smashes"
}
```

### 26. Create Doubles Match
```http
POST http://localhost:5000/api/matches
Authorization: Bearer YOUR_TOKEN_HERE
Content-Type: application/json

{
  "date": "2025-11-21",
  "matchType": "Doubles",
  "opponent": "Team Alpha",
  "partner": "Jane Doe",
  "result": "Loss",
  "score": {
    "player1Set1": 19,
    "player2Set1": 21,
    "player1Set2": 21,
    "player2Set2": 19,
    "player1Set3": 18,
    "player2Set3": 21
  },
  "duration": 60,
  "performance": {
    "rating": 3,
    "strengths": ["Good net play", "Communication"],
    "weaknesses": ["Defense", "Court coverage"]
  }
}
```

### 27. Get All Matches
```http
GET http://localhost:5000/api/matches
Authorization: Bearer YOUR_TOKEN_HERE
```

### 28. Get Matches by Result
```http
GET http://localhost:5000/api/matches?result=Win
Authorization: Bearer YOUR_TOKEN_HERE
```

### 29. Get Matches by Type
```http
GET http://localhost:5000/api/matches?matchType=Singles
Authorization: Bearer YOUR_TOKEN_HERE
```

### 30. Update Match
```http
PUT http://localhost:5000/api/matches/MATCH_ID_HERE
Authorization: Bearer YOUR_TOKEN_HERE
Content-Type: application/json

{
  "notes": "Updated notes after reviewing video",
  "performance": {
    "rating": 4,
    "strengths": ["Smash", "Footwork"],
    "weaknesses": ["Backhand", "Net shots"]
  }
}
```

### 31. Delete Match
```http
DELETE http://localhost:5000/api/matches/MATCH_ID_HERE
Authorization: Bearer YOUR_TOKEN_HERE
```

---

## 📊 Analytics Endpoints (Protected)

### 32. Get Overall Analytics
```http
GET http://localhost:5000/api/analytics
Authorization: Bearer YOUR_TOKEN_HERE
```

### 33. Get Analytics by Date Range
```http
GET http://localhost:5000/api/analytics?startDate=2025-11-01&endDate=2025-11-30
Authorization: Bearer YOUR_TOKEN_HERE
```

### 34. Get Progress Over Time
```http
GET http://localhost:5000/api/analytics/progress?period=30
Authorization: Bearer YOUR_TOKEN_HERE
```

### 35. Get Recent Activity
```http
GET http://localhost:5000/api/analytics/recent?limit=10
Authorization: Bearer YOUR_TOKEN_HERE
```

### 36. Get Personal Bests
```http
GET http://localhost:5000/api/analytics/bests
Authorization: Bearer YOUR_TOKEN_HERE
```

---

## 👥 User Management Endpoints (Admin Only)

### 37. Get All Users
```http
GET http://localhost:5000/api/users
Authorization: Bearer ADMIN_TOKEN_HERE
```

### 38. Get Single User
```http
GET http://localhost:5000/api/users/USER_ID_HERE
Authorization: Bearer ADMIN_TOKEN_HERE
```

### 39. Update User
```http
PUT http://localhost:5000/api/users/USER_ID_HERE
Authorization: Bearer ADMIN_TOKEN_HERE
Content-Type: application/json

{
  "role": "admin",
  "isActive": true
}
```

### 40. Delete User
```http
DELETE http://localhost:5000/api/users/USER_ID_HERE
Authorization: Bearer ADMIN_TOKEN_HERE
```

---

## 🏥 Health Check

### 41. Server Health Check
```http
GET http://localhost:5000/health
```

---

## 📝 Testing Workflow

### Step 1: Register & Login
1. Use endpoint #1 to register
2. Use endpoint #2 to login
3. **Save the token from login response**

### Step 2: Get Reference Data
4. Use endpoint #5 to get all drills
5. Use endpoint #11 to get all exercises
6. **Save drill and exercise IDs for later**

### Step 3: Create Sessions
7. Use endpoint #15, #16, or #17 to create sessions
8. Use endpoint #18 to verify sessions were created

### Step 4: Create Matches
9. Use endpoint #25 or #26 to create matches
10. Use endpoint #27 to verify matches

### Step 5: View Analytics
11. Use endpoint #32 to see overall statistics
12. Use endpoint #34 to see progress
13. Use endpoint #36 to see personal bests

---

## 🔧 Tips for Testing

### Using Thunder Client (VS Code)
1. Install Thunder Client extension
2. Create new request
3. Copy/paste examples above
4. Replace `YOUR_TOKEN_HERE` with actual token
5. Replace `ID_HERE` with actual MongoDB ObjectIds

### Using cURL (Command Line)
```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@test.com","password":"test123"}'

# Login (save token)
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"test123"}'

# Get drills
curl http://localhost:5000/api/drills

# Get sessions (with auth)
curl http://localhost:5000/api/sessions \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### Common Status Codes
- **200** - Success
- **201** - Created
- **400** - Bad Request (check request body)
- **401** - Unauthorized (invalid/missing token)
- **403** - Forbidden (insufficient permissions)
- **404** - Not Found
- **500** - Server Error (check server logs)

---

## 🎯 Quick Test Checklist

- [ ] Health check works
- [ ] Can register new user
- [ ] Can login and get token
- [ ] Can get drills (public)
- [ ] Can get exercises (public)
- [ ] Can create on-court session (with token)
- [ ] Can create fitness session (with token)
- [ ] Can get my sessions (with token)
- [ ] Can create match (with token)
- [ ] Can get analytics (with token)
- [ ] Token expires correctly
- [ ] Error messages are clear

---

**Ready to test!** Start with registration and login, then explore other endpoints. 🚀
