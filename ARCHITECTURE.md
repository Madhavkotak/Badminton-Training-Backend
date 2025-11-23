# Backend Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────────────┐
│                         CLIENT (React Frontend)                          │
│                         http://localhost:3000                           │
└────────────────────────────┬────────────────────────────────────────────┘
                             │
                             │ HTTP Requests (JSON)
                             │ Authorization: Bearer <JWT>
                             │
┌────────────────────────────▼────────────────────────────────────────────┐
│                    EXPRESS SERVER (Node.js)                              │
│                    http://localhost:5000                                 │
│                                                                          │
│  ┌────────────────────────────────────────────────────────────────────┐ │
│  │                         MIDDLEWARE LAYER                            │ │
│  │                                                                      │ │
│  │  ┌───────────┐  ┌──────────┐  ┌────────────┐  ┌────────────────┐  │ │
│  │  │   CORS    │→ │  Morgan  │→ │ Body Parse │→ │  JSON Parser   │  │ │
│  │  │  Config   │  │ (Logging)│  │  (URL/JSON)│  │   Middleware   │  │ │
│  │  └───────────┘  └──────────┘  └────────────┘  └────────────────┘  │ │
│  │                                                                      │ │
│  │  ┌──────────────────────────────────────────────────────────────┐  │ │
│  │  │              JWT AUTHENTICATION MIDDLEWARE                    │  │ │
│  │  │  • Verify token                                              │  │ │
│  │  │  • Extract user from token                                   │  │ │
│  │  │  • Attach user to request object                            │  │ │
│  │  │  • Role-based authorization (user/admin)                    │  │ │
│  │  └──────────────────────────────────────────────────────────────┘  │ │
│  │                                                                      │ │
│  │  ┌──────────────────────────────────────────────────────────────┐  │ │
│  │  │                VALIDATION MIDDLEWARE                          │  │ │
│  │  │  • Express-validator                                         │  │ │
│  │  │  • Request body validation                                   │  │ │
│  │  │  • Field sanitization                                        │  │ │
│  │  └──────────────────────────────────────────────────────────────┘  │ │
│  └────────────────────────────────────────────────────────────────────┘ │
│                                                                          │
│  ┌────────────────────────────────────────────────────────────────────┐ │
│  │                           ROUTES LAYER                              │ │
│  │                                                                      │ │
│  │  /api/auth/*        → authRoutes.js       (Public + Protected)     │ │
│  │  /api/users/*       → userRoutes.js       (Admin Only)             │ │
│  │  /api/drills/*      → drillRoutes.js      (Public + Admin)         │ │
│  │  /api/exercises/*   → exerciseRoutes.js   (Public + Admin)         │ │
│  │  /api/sessions/*    → sessionRoutes.js    (Protected)              │ │
│  │  /api/matches/*     → matchRoutes.js      (Protected)              │ │
│  │  /api/analytics/*   → analyticsRoutes.js  (Protected)              │ │
│  │                                                                      │ │
│  └─────────────────┬────────────────────────────────────────────────── │ │
│                    │                                                    │ │
│  ┌─────────────────▼──────────────────────────────────────────────────┐ │
│  │                       CONTROLLERS LAYER                             │ │
│  │                      (Business Logic)                               │ │
│  │                                                                      │ │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────────────────┐ │ │
│  │  │     Auth     │  │    Users     │  │        Drills            │ │ │
│  │  │  Controller  │  │  Controller  │  │      Controller          │ │ │
│  │  │              │  │              │  │                          │ │ │
│  │  │ • register   │  │ • getUsers   │  │ • getDrills             │ │ │
│  │  │ • login      │  │ • getUser    │  │ • getDrill              │ │ │
│  │  │ • getMe      │  │ • updateUser │  │ • createDrill (admin)   │ │ │
│  │  │ • updateProf │  │ • deleteUser │  │ • updateDrill (admin)   │ │ │
│  │  └──────────────┘  └──────────────┘  │ • deleteDrill (admin)   │ │ │
│  │                                       │ • getDrillTypes         │ │ │
│  │  ┌──────────────┐  ┌──────────────┐  └──────────────────────────┘ │ │
│  │  │  Exercises   │  │   Sessions   │                               │ │
│  │  │  Controller  │  │  Controller  │                               │ │
│  │  │              │  │              │                               │ │
│  │  │ • getExer    │  │ • getSessions│  ┌──────────────────────────┐ │ │
│  │  │ • createExer │  │ • getSession │  │       Matches            │ │ │
│  │  │ • updateExer │  │ • createSess │  │      Controller          │ │ │
│  │  │ • deleteExer │  │ • updateSess │  │                          │ │ │
│  │  │ • getCatego  │  │ • deleteSess │  │ • getMatches            │ │ │
│  │  └──────────────┘  │ • getCalen   │  │ • createMatch           │ │ │
│  │                    └──────────────┘  │ • updateMatch           │ │ │
│  │  ┌──────────────────────────────┐    │ • deleteMatch           │ │ │
│  │  │     Analytics Controller     │    └──────────────────────────┘ │ │
│  │  │                              │                                  │ │
│  │  │ • getAnalytics               │                                  │ │
│  │  │ • getProgress                │                                  │ │
│  │  │ • getRecentActivity          │                                  │ │
│  │  │ • getPersonalBests           │                                  │ │
│  │  └──────────────────────────────┘                                  │ │
│  └─────────────────┬────────────────────────────────────────────────── │ │
│                    │                                                    │ │
│  ┌─────────────────▼──────────────────────────────────────────────────┐ │
│  │                         MODELS LAYER                                │ │
│  │                    (Mongoose Schemas)                               │ │
│  │                                                                      │ │
│  │  ┌───────────┐  ┌───────────┐  ┌───────────┐  ┌────────────────┐  │ │
│  │  │   User    │  │   Drill   │  │ Exercise  │  │    Session     │  │ │
│  │  │   Model   │  │   Model   │  │   Model   │  │     Model      │  │ │
│  │  │           │  │           │  │           │  │                │  │ │
│  │  │ • name    │  │ • name    │  │ • name    │  │ • user         │  │ │
│  │  │ • email   │  │ • type    │  │ • category│  │ • date         │  │ │
│  │  │ • password│  │ • desc    │  │ • desc    │  │ • sessionType  │  │ │
│  │  │ • role    │  │ • diff    │  │ • muscles │  │ • drillType    │  │ │
│  │  │ • profile │  │ • duration│  │ • sets    │  │ • duration     │  │ │
│  │  │ • isActive│  │ • daysOf  │  │ • reps    │  │ • players      │  │ │
│  │  │           │  │ • equip   │  │ • equip   │  │ • exercises    │  │ │
│  │  └───────────┘  └───────────┘  └───────────┘  │ • notes        │  │ │
│  │                                                │ • rating       │  │ │
│  │  ┌───────────────────────────────────────┐    └────────────────┘  │ │
│  │  │           Match Model                 │                         │ │
│  │  │                                       │                         │ │
│  │  │ • user       • opponent               │                         │ │
│  │  │ • date       • partner                │                         │ │
│  │  │ • matchType  • result                 │                         │ │
│  │  │ • score      • duration               │                         │ │
│  │  │ • location   • performance            │                         │ │
│  │  └───────────────────────────────────────┘                         │ │
│  └─────────────────┬────────────────────────────────────────────────── │ │
│                    │                                                    │ │
│  ┌─────────────────▼──────────────────────────────────────────────────┐ │
│  │                    ERROR HANDLER MIDDLEWARE                         │ │
│  │                                                                      │ │
│  │  • Mongoose errors (CastError, ValidationError, DuplicateKey)      │ │
│  │  • JWT errors (Invalid token, Expired token)                       │ │
│  │  • Custom error formatting                                         │ │
│  │  • Development vs Production error details                         │ │
│  └────────────────────────────────────────────────────────────────────┘ │
└────────────────────────────┬────────────────────────────────────────────┘
                             │
                             │ MongoDB Query/Response
                             │
┌────────────────────────────▼────────────────────────────────────────────┐
│                    MONGODB ATLAS (Cloud Database)                        │
│              mongodb+srv://badmintontraining.taoq4ps.mongodb.net        │
│                                                                          │
│  ┌────────────────────────────────────────────────────────────────────┐ │
│  │                        COLLECTIONS                                  │ │
│  │                                                                      │ │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────────────┐  │ │
│  │  │  users   │  │  drills  │  │exercises │  │    sessions      │  │ │
│  │  │          │  │          │  │          │  │                  │  │ │
│  │  │ Documents│  │ Documents│  │ Documents│  │    Documents     │  │ │
│  │  │ with     │  │ with     │  │ with     │  │    with         │  │ │
│  │  │ bcrypt   │  │ drill    │  │ exercise │  │    user refs    │  │ │
│  │  │ hashed   │  │ details  │  │ details  │  │    & exercises  │  │ │
│  │  │ passwords│  │          │  │          │  │                  │  │ │
│  │  └──────────┘  └──────────┘  └──────────┘  └──────────────────┘  │ │
│  │                                                                      │ │
│  │  ┌──────────┐                                                       │ │
│  │  │ matches  │                                                       │ │
│  │  │          │                                                       │ │
│  │  │ Documents│                                                       │ │
│  │  │ with     │                                                       │ │
│  │  │ match    │                                                       │ │
│  │  │ details  │                                                       │ │
│  │  │ & scores │                                                       │ │
│  │  └──────────┘                                                       │ │
│  │                                                                      │ │
│  │  INDEXES:                                                           │ │
│  │  • users: email (unique)                                           │ │
│  │  • drills: name (unique), type, difficulty                         │ │
│  │  • exercises: name (unique), category                              │ │
│  │  • sessions: user + date, sessionType                              │ │
│  │  • matches: user + date, matchType                                 │ │
│  └────────────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────────────┘


DATA FLOW EXAMPLES:
═══════════════════════════════════════════════════════════════════════════

┌─ User Registration Flow ─────────────────────────────────────────────────┐
│                                                                           │
│  1. POST /api/auth/register                                              │
│     { name, email, password }                                            │
│                                                                           │
│  2. authRoutes → Validation Middleware                                   │
│     • Check email format                                                 │
│     • Check password length                                              │
│     • Sanitize inputs                                                    │
│                                                                           │
│  3. authController.register()                                            │
│     • Check if user exists                                               │
│     • Hash password with bcrypt                                          │
│     • Create user document                                               │
│                                                                           │
│  4. User Model (Mongoose)                                                │
│     • pre('save') hook hashes password                                   │
│     • Validate schema                                                    │
│     • Save to MongoDB                                                    │
│                                                                           │
│  5. Generate JWT Token                                                   │
│     • Sign token with user ID                                            │
│     • Set expiration (30 days)                                           │
│                                                                           │
│  6. Response                                                             │
│     { success: true, data: { user, token } }                            │
│                                                                           │
└───────────────────────────────────────────────────────────────────────────┘

┌─ Create Session Flow (Protected) ────────────────────────────────────────┐
│                                                                           │
│  1. POST /api/sessions                                                   │
│     Authorization: Bearer <token>                                        │
│     { date, sessionType, drillType, duration, players, exercises }      │
│                                                                           │
│  2. sessionRoutes → Auth Middleware                                      │
│     • Extract token from header                                          │
│     • Verify JWT signature                                               │
│     • Decode user ID from token                                          │
│     • Attach user to request: req.user                                   │
│                                                                           │
│  3. sessionController.createSession()                                    │
│     • Add req.user.id to session data                                    │
│     • Validate session type                                              │
│     • Check required fields                                              │
│                                                                           │
│  4. Session Model (Mongoose)                                             │
│     • Validate against schema                                            │
│     • Check drill exists (if on-court)                                   │
│     • Check exercises exist (if fitness)                                 │
│     • Save to MongoDB with user reference                                │
│                                                                           │
│  5. Response                                                             │
│     { success: true, data: { session } }                                │
│                                                                           │
└───────────────────────────────────────────────────────────────────────────┘

┌─ Get Analytics Flow ──────────────────────────────────────────────────────┐
│                                                                           │
│  1. GET /api/analytics?startDate=2025-11-01&endDate=2025-11-30          │
│     Authorization: Bearer <token>                                        │
│                                                                           │
│  2. analyticsRoutes → Auth Middleware                                    │
│     • Verify JWT token                                                   │
│     • Extract user ID                                                    │
│                                                                           │
│  3. analyticsController.getAnalytics()                                   │
│     • Query sessions for user + date range                               │
│     • Query matches for user + date range                                │
│                                                                           │
│  4. Mongoose Aggregation                                                 │
│     • Session.find({ user, date: { $gte, $lte } })                     │
│     • Match.find({ user, date: { $gte, $lte } })                       │
│     • Calculate totals, averages, breakdowns                             │
│                                                                           │
│  5. Data Processing                                                      │
│     • Calculate drill type breakdown                                     │
│     • Calculate exercise categories                                      │
│     • Calculate win rate                                                 │
│     • Group by week/day                                                  │
│                                                                           │
│  6. Response                                                             │
│     {                                                                    │
│       success: true,                                                     │
│       data: {                                                            │
│         overview: { ... },                                               │
│         drillTypeBreakdown: { ... },                                     │
│         matchStats: { ... }                                              │
│       }                                                                  │
│     }                                                                    │
│                                                                           │
└───────────────────────────────────────────────────────────────────────────┘


SECURITY FEATURES:
═══════════════════════════════════════════════════════════════════════════

┌─ Authentication & Authorization ──────────────────────────────────────────┐
│                                                                           │
│  JWT (JSON Web Tokens)                                                   │
│  ├─ Token generated on login/register                                    │
│  ├─ Token contains user ID and expiration                                │
│  ├─ Token verified on protected routes                                   │
│  └─ Token expires after 30 days                                          │
│                                                                           │
│  Password Security                                                       │
│  ├─ Bcrypt hashing with salt rounds (10)                                 │
│  ├─ Passwords never stored in plain text                                 │
│  ├─ Password field excluded from queries by default                      │
│  └─ Secure password comparison method                                    │
│                                                                           │
│  Role-Based Access Control                                               │
│  ├─ User roles: 'user' (default), 'admin'                               │
│  ├─ Admin-only routes protected with authorize() middleware              │
│  ├─ Users can only access their own data                                 │
│  └─ Admin can manage all users and data                                  │
│                                                                           │
│  Input Validation                                                        │
│  ├─ Express-validator on all POST/PUT routes                             │
│  ├─ Email format validation                                              │
│  ├─ Field length restrictions                                            │
│  ├─ Type checking (string, number, date)                                 │
│  └─ Enum validation for specific fields                                  │
│                                                                           │
│  MongoDB Security                                                        │
│  ├─ Mongoose sanitization prevents injection                             │
│  ├─ Schema validation enforced                                           │
│  ├─ Unique indexes on email, names                                       │
│  └─ Proper error handling without data leaks                             │
│                                                                           │
│  CORS Configuration                                                      │
│  ├─ Whitelist specific frontend URL                                      │
│  ├─ Credentials enabled for cookies                                      │
│  └─ Configurable per environment                                         │
│                                                                           │
└───────────────────────────────────────────────────────────────────────────┘


ERROR HANDLING:
═══════════════════════════════════════════════════════════════════════════

┌─ Global Error Handler ────────────────────────────────────────────────────┐
│                                                                           │
│  Mongoose Errors                                                         │
│  ├─ CastError → "Resource not found" (404)                              │
│  ├─ ValidationError → Field-specific messages (400)                      │
│  └─ DuplicateKey → "Already exists" (400)                               │
│                                                                           │
│  JWT Errors                                                              │
│  ├─ JsonWebTokenError → "Invalid token" (401)                           │
│  └─ TokenExpiredError → "Token expired" (401)                           │
│                                                                           │
│  Response Format                                                         │
│  {                                                                       │
│    success: false,                                                       │
│    message: "Error description",                                         │
│    errors: [...] // validation errors only                              │
│  }                                                                       │
│                                                                           │
│  Development vs Production                                               │
│  ├─ Development: Full error stack traces                                 │
│  └─ Production: Generic error messages                                   │
│                                                                           │
└───────────────────────────────────────────────────────────────────────────┘
```

## Technology Stack Details

```
┌─────────────────────────────────────────────────────────────┐
│  Runtime & Framework                                        │
├─────────────────────────────────────────────────────────────┤
│  • Node.js (JavaScript runtime)                            │
│  • Express.js 4.18+ (Web framework)                        │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│  Database                                                   │
├─────────────────────────────────────────────────────────────┤
│  • MongoDB Atlas (Cloud database)                          │
│  • Mongoose 8.0+ (ODM - Object Data Modeling)              │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│  Authentication & Security                                  │
├─────────────────────────────────────────────────────────────┤
│  • jsonwebtoken 9.0+ (JWT tokens)                          │
│  • bcryptjs 2.4+ (Password hashing)                        │
│  • express-validator 7.0+ (Input validation)               │
│  • cors 2.8+ (Cross-Origin Resource Sharing)               │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│  Development Tools                                          │
├─────────────────────────────────────────────────────────────┤
│  • nodemon 3.0+ (Auto-restart on changes)                  │
│  • morgan 1.10+ (HTTP request logger)                      │
│  • dotenv 16.3+ (Environment variables)                    │
└─────────────────────────────────────────────────────────────┘
```

---

This backend is production-ready with comprehensive security, validation, and error handling! 🚀
