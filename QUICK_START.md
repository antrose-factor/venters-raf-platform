# Quick Start Guide - Get Running in 10 Minutes

## What We've Built So Far

✅ Complete project structure (backend + frontend)
✅ Backend API foundation (Express + MongoDB + TypeScript)
✅ Frontend foundation (React + TypeScript + Vite)
✅ Core data models (User, Client, Matter/Case)
✅ Docker configuration for databases
✅ Authentication framework ready
✅ Comprehensive documentation

## Get It Running - Right Now!

### Step 1: Install Backend Dependencies (2 minutes)

```bash
cd "/Users/antonrose/Library/CloudStorage/GoogleDrive-antrose@salixsouth.ai/My Drive/Clients/Venters Inc/Project/Build/venters-raf-platform/backend"
npm install
```

While that's running, open a new terminal tab.

### Step 2: Install Frontend Dependencies (2 minutes)

```bash
cd "/Users/antonrose/Library/CloudStorage/GoogleDrive-antrose@salixsouth.ai/My Drive/Clients/Venters Inc/Project/Build/venters-raf-platform/frontend"
npm install
```

### Step 3: Start Docker Services (1 minute)

In a new terminal tab:

```bash
cd "/Users/antonrose/Library/CloudStorage/GoogleDrive-antrose@salixsouth.ai/My Drive/Clients/Venters Inc/Project/Build/venters-raf-platform"
docker-compose up -d mongodb redis
```

Wait for "started" messages, then verify:

```bash
docker ps
```

You should see `venters-mongodb` and `venters-redis` running.

### Step 4: Create Environment Files

Backend:

```bash
cd backend
cp .env.example .env
```

Frontend:

```bash
cd ../frontend
cp .env.example .env
```

The defaults work for local development - no need to edit yet!

### Step 5: Start Backend (30 seconds)

In your backend terminal:

```bash
npm run dev
```

You should see:
```
[timestamp] info: MongoDB Connected: localhost
[timestamp] info: Redis connected successfully
[timestamp] info: Server is running on port 5000
```

✅ **Test it:** Open http://localhost:5000/health in your browser

### Step 6: Start Frontend (30 seconds)

In your frontend terminal:

```bash
npm run dev
```

You should see:
```
VITE v7.2.4  ready in 500 ms
➜  Local:   http://localhost:3000/
```

✅ **Test it:** Open http://localhost:3000 in your browser

---

## What You Have Now

- ✅ **Backend API** running on http://localhost:5000
- ✅ **Frontend App** running on http://localhost:3000
- ✅ **MongoDB** database ready (port 27017)
- ✅ **Redis** cache ready (port 6379)
- ✅ **Full TypeScript** type safety
- ✅ **Hot Reload** on both backend and frontend

---

## What to Build Next

### Option 1: Build Authentication (Sprint 1)

**What you'll build:**
- Google OAuth login
- JWT token-based authentication
- User session management
- Protected routes

**Where to start:** [DEVELOPMENT_ROADMAP.md](./DEVELOPMENT_ROADMAP.md) → Sprint 1

**Estimated time:** 1-2 days

### Option 2: Build Dashboard & Case List (Sprint 2)

**What you'll build:**
- Main dashboard with statistics
- Case list with search and filters
- Case detail page
- Responsive UI

**Where to start:** [DEVELOPMENT_ROADMAP.md](./DEVELOPMENT_ROADMAP.md) → Sprint 2

**Estimated time:** 2-3 days

### Option 3: I'll Help You Build It Step-by-Step

Tell Claude which sprint you want to tackle first, and I'll:
1. Create all the necessary files
2. Write the backend routes
3. Build the frontend components
4. Set up the integrations
5. Test everything with you

---

## Project Structure Overview

```
venters-raf-platform/
├── backend/
│   ├── src/
│   │   ├── models/           # ✅ User, Client, Matter already created
│   │   ├── routes/           # TODO: API endpoints
│   │   ├── controllers/      # TODO: Business logic
│   │   ├── middleware/       # TODO: Auth, validation
│   │   ├── services/         # TODO: NextCloud, Gmail, etc.
│   │   ├── jobs/             # TODO: Scheduled tasks
│   │   ├── utils/            # ✅ Logger created
│   │   ├── config/           # ✅ Database & Redis created
│   │   ├── types/            # ✅ TypeScript interfaces created
│   │   ├── app.ts            # ✅ Express app configured
│   │   └── server.ts         # ✅ Server entry point
│   ├── package.json          # ✅ All dependencies defined
│   └── tsconfig.json         # ✅ TypeScript configured
│
├── frontend/
│   ├── src/
│   │   ├── components/       # TODO: React components
│   │   ├── pages/            # TODO: Page components
│   │   ├── hooks/            # TODO: Custom hooks
│   │   ├── services/         # TODO: API calls
│   │   ├── store/            # TODO: Zustand state
│   │   ├── types/            # TODO: TypeScript types
│   │   └── utils/            # TODO: Helper functions
│   ├── package.json          # ✅ All dependencies defined
│   └── vite.config.ts        # ✅ Vite configured
│
├── docker-compose.yml        # ✅ MongoDB + Redis
├── README.md                 # ✅ Project overview
├── SETUP_GUIDE.md           # ✅ Detailed setup instructions
├── DEVELOPMENT_ROADMAP.md   # ✅ 10-week implementation plan
└── QUICK_START.md           # ✅ This file!
```

---

## Key Documents

1. **[SETUP_GUIDE.md](./SETUP_GUIDE.md)** - Detailed setup with troubleshooting
2. **[DEVELOPMENT_ROADMAP.md](./DEVELOPMENT_ROADMAP.md)** - Complete 10-sprint plan
3. **[Technical Requirements](./venters_technical_requirements_scope.md)** - Full Phase 1 specs
4. **[CLAUDE.md](./CLAUDE.md)** - Project context and background

---

## Next Steps - Choose Your Path

### Path A: Follow the Roadmap (Structured)

Work through sprints 1-10 in order:
1. Authentication
2. Dashboard
3. Client/Matter Intake
4. Document Management
5. Prescription Alerts
6. Follow-ups
7. Activity Capture
8. Reporting
9. Polish & Testing
10. Deployment

**Best for:** Methodical, complete implementation

### Path B: Build Vertically (Feature-First)

Pick one complete feature and build it end-to-end:
1. Choose: Client Intake, Document Upload, or Prescription Alerts
2. Build backend API
3. Build frontend UI
4. Test and iterate

**Best for:** Quick wins, demonstrate value early

### Path C: Guided Step-by-Step

Tell Claude: "Let's build authentication" (or any feature)

Claude will:
- Create all files
- Explain each piece
- Help you test
- Debug issues

**Best for:** Learning while building, pair programming

---

## Common Commands

### Development

```bash
# Start everything with Docker (from project root)
docker-compose up -d

# Start backend (from backend/)
npm run dev

# Start frontend (from frontend/)
npm run dev

# Stop Docker services
docker-compose down

# View logs
docker-compose logs -f mongodb
docker-compose logs -f redis
```

### Database Access

```bash
# MongoDB shell
docker exec -it venters-mongodb mongosh -u admin -p venters2026

# View data
use venters_raf
db.users.find()
db.matters.find()
db.clients.find()
```

### Reset Everything

```bash
# If you need to start fresh
docker-compose down -v  # Stops and removes volumes (deletes data!)
docker-compose up -d    # Start fresh
```

---

## Troubleshooting

### Backend won't start

1. Check MongoDB is running: `docker ps`
2. Check `.env` file exists: `ls backend/.env`
3. Check logs for specific error

### Frontend won't start

1. Delete `node_modules` and reinstall: `rm -rf node_modules && npm install`
2. Check `.env` file exists: `ls frontend/.env`

### Can't connect to database

1. Verify MongoDB container is running: `docker ps | grep mongodb`
2. Test connection: `docker exec -it venters-mongodb mongosh -u admin -p venters2026`

---

## I'm Ready - What's Next?

Tell Claude which path you want to take:

1. **"Let's build authentication"** - Start Sprint 1
2. **"Show me the dashboard"** - Start Sprint 2
3. **"Let's integrate NextCloud"** - File management
4. **"Help me understand the architecture"** - Deep dive
5. **"Let's deploy this"** - Production setup

Or just say: **"What should we build first?"**

---

**You've got a solid foundation. Let's build something amazing! 🚀**
