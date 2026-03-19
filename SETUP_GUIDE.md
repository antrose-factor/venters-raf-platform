# Venters RAF Platform - Complete Setup Guide

## Overview
This guide will walk you through setting up the Venters RAF Case Management Platform from scratch. Follow each step carefully.

## Prerequisites

Before you begin, ensure you have the following installed on your system:

1. **Node.js 18+** - [Download](https://nodejs.org/)
   ```bash
   node --version  # Should be 18.x or higher
   npm --version   # Should be 9.x or higher
   ```

2. **MongoDB** - We'll use Docker for this (easiest option)
   - Install Docker Desktop: [Download](https://www.docker.com/products/docker-desktop/)

3. **Git** (optional but recommended)
   ```bash
   git --version
   ```

4. **A Code Editor** - VS Code recommended

## Step 1: Install Backend Dependencies

Open your terminal and navigate to the backend directory:

```bash
cd "/Users/antonrose/Library/CloudStorage/GoogleDrive-antrose@salixsouth.ai/My Drive/Clients/Venters Inc/Project/Build/venters-raf-platform/backend"
```

Install all Node.js packages:

```bash
npm install
```

This will install:
- Express.js (API framework)
- Mongoose (MongoDB ODM)
- TypeScript and dev tools
- Authentication libraries
- All other dependencies

**Expected time:** 2-3 minutes

## Step 2: Install Frontend Dependencies

Open a new terminal tab/window and navigate to the frontend directory:

```bash
cd "/Users/antonrose/Library/CloudStorage/GoogleDrive-antrose@salixsouth.ai/My Drive/Clients/Venters Inc/Project/Build/venters-raf-platform/frontend"
```

Install React and all UI dependencies:

```bash
npm install
```

This will install:
- React 19 + TypeScript
- TanStack Query (data fetching)
- Zustand (state management)
- TailwindCSS (styling)
- React Router (navigation)
- Form libraries and utilities

**Expected time:** 2-3 minutes

## Step 3: Start MongoDB and Redis with Docker

From the project root directory:

```bash
cd "/Users/antonrose/Library/CloudStorage/GoogleDrive-antrose@salixsouth.ai/My Drive/Clients/Venters Inc/Project/Build/venters-raf-platform"
```

Start the database services:

```bash
docker-compose up -d mongodb redis
```

This command:
- Downloads MongoDB and Redis Docker images (first time only)
- Starts MongoDB on port 27017
- Starts Redis on port 6379
- Runs them in the background (-d flag)

Verify they're running:

```bash
docker ps
```

You should see both `venters-mongodb` and `venters-redis` running.

**Expected time:** 1-2 minutes (first time may take longer to download images)

## Step 4: Configure Environment Variables

### Backend Configuration

Create the backend `.env` file:

```bash
cd backend
cp .env.example .env
```

Open `.env` in your code editor and update with your credentials:

```env
# Server Configuration
NODE_ENV=development
PORT=5000

# Database (leave as-is if using Docker)
MONGODB_URI=mongodb://admin:venters2026@localhost:27017/venters_raf?authSource=admin

# Redis (leave as-is if using Docker)
REDIS_URL=redis://localhost:6379

# JWT - IMPORTANT: Change this to a random secret in production!
JWT_SECRET=your-super-secret-jwt-key-change-in-production-use-openssl-rand-base64-32
JWT_EXPIRES_IN=7d

# Google OAuth (you'll set this up later)
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
GOOGLE_CALLBACK_URL=http://localhost:5000/api/auth/google/callback

# NextCloud Integration (your existing NextCloud credentials)
NEXTCLOUD_URL=https://your-nextcloud-instance.com
NEXTCLOUD_USERNAME=your-nextcloud-username
NEXTCLOUD_PASSWORD=your-nextcloud-app-password

# Gmail API (you'll set this up later)
GMAIL_CLIENT_ID=your-gmail-client-id
GMAIL_CLIENT_SECRET=your-gmail-client-secret
GMAIL_REDIRECT_URI=http://localhost:5000/api/gmail/callback

# Twilio (for SMS alerts - optional for now)
TWILIO_ACCOUNT_SID=your-twilio-account-sid
TWILIO_AUTH_TOKEN=your-twilio-auth-token
TWILIO_PHONE_NUMBER=+27123456789

# Frontend URL
FRONTEND_URL=http://localhost:3000
```

### Frontend Configuration

Create the frontend `.env` file:

```bash
cd ../frontend
cp .env.example .env
```

Edit `.env`:

```env
VITE_API_URL=http://localhost:5000/api
VITE_APP_NAME=Venters RAF Platform
VITE_GOOGLE_CLIENT_ID=your-google-client-id
```

## Step 5: Start the Backend Server

From the backend directory:

```bash
cd backend
npm run dev
```

You should see:

```
[timestamp] info: MongoDB Connected: localhost
[timestamp] info: Redis connected successfully
[timestamp] info: Server is running on port 5000
[timestamp] info: Environment: development
[timestamp] info: API Base URL: http://localhost:5000/api
```

**Leave this terminal running** - this is your backend server.

Test it by opening in your browser: http://localhost:5000/health

You should see:

```json
{
  "status": "ok",
  "timestamp": "2026-01-09T...",
  "uptime": 5.123
}
```

## Step 6: Start the Frontend Development Server

Open a new terminal tab/window and navigate to frontend:

```bash
cd frontend
npm run dev
```

You should see:

```
VITE v7.2.4  ready in 500 ms

➜  Local:   http://localhost:3000/
➜  Network: use --host to expose
➜  press h + enter to show help
```

Open your browser to: http://localhost:3000

You should see the React app running!

## Step 7: Verify Everything Works

At this point, you should have 3 things running:

1. **Backend API** - http://localhost:5000
2. **Frontend App** - http://localhost:3000
3. **Docker Services** (MongoDB + Redis) - Check with `docker ps`

### Quick Test Checklist:

- [ ] Backend health check responds: http://localhost:5000/health
- [ ] Frontend loads: http://localhost:3000
- [ ] No error messages in either terminal
- [ ] MongoDB logs show "MongoDB Connected" in backend terminal
- [ ] Redis logs show "Redis connected" in backend terminal

## Next Steps

Now that your development environment is running, you'll build:

1. **Authentication System** - Google OAuth login
2. **Dashboard UI** - Main case management interface
3. **API Routes** - RESTful endpoints for cases, clients, documents
4. **NextCloud Integration** - File upload and management
5. **Gmail Integration** - Email capture and sending
6. **Prescription Alerts** - Automated deadline monitoring

## Troubleshooting

### MongoDB Connection Errors

**Error:** `MongoServerError: Authentication failed`

**Solution:**
1. Stop all containers: `docker-compose down`
2. Remove the volume: `docker volume rm venters-raf-platform_mongodb_data`
3. Start fresh: `docker-compose up -d mongodb redis`

### Port Already in Use

**Error:** `EADDRINUSE: address already in use :::5000` or `:::3000`

**Solution:**
1. Find what's using the port: `lsof -i :5000` (or :3000)
2. Kill the process: `kill -9 <PID>`
3. Or change the port in `.env` files

### TypeScript Errors

**Error:** `Cannot find module` or type errors

**Solution:**
```bash
# In backend or frontend directory
rm -rf node_modules package-lock.json
npm install
```

### Docker Not Running

**Error:** `Cannot connect to the Docker daemon`

**Solution:**
1. Start Docker Desktop application
2. Wait for it to fully start (whale icon in menu bar)
3. Try `docker ps` again

## Development Workflow

### Daily Startup

1. Start Docker services (if not running):
   ```bash
   docker-compose up -d mongodb redis
   ```

2. Start backend (in one terminal):
   ```bash
   cd backend && npm run dev
   ```

3. Start frontend (in another terminal):
   ```bash
   cd frontend && npm run dev
   ```

### Stopping Everything

1. Stop backend: `Ctrl+C` in backend terminal
2. Stop frontend: `Ctrl+C` in frontend terminal
3. Stop Docker services:
   ```bash
   docker-compose down
   ```

   Or keep them running (they use minimal resources when idle)

## Environment Variables Reference

### Critical Variables (Must Configure)

- `JWT_SECRET` - Used to sign authentication tokens (CHANGE IN PRODUCTION!)
- `MONGODB_URI` - Database connection string
- `FRONTEND_URL` - For CORS configuration
- `NEXTCLOUD_URL` + credentials - Your existing NextCloud instance

### Optional Variables (Can Configure Later)

- Google OAuth credentials - For SSO login
- Gmail API credentials - For email integration
- Twilio credentials - For SMS alerts

## Database Access

To view your MongoDB data during development:

### Option 1: MongoDB Compass (GUI)

1. Download: https://www.mongodb.com/products/compass
2. Connection string: `mongodb://admin:venters2026@localhost:27017/venters_raf?authSource=admin`

### Option 2: Command Line

```bash
docker exec -it venters-mongodb mongosh -u admin -p venters2026 --authenticationDatabase admin
```

Then:
```javascript
use venters_raf
db.users.find()        // View users
db.matters.find()      // View cases
db.clients.find()      // View clients
```

## Getting Help

If you encounter issues:

1. Check this guide's Troubleshooting section
2. Review error messages carefully
3. Check terminal logs for both frontend and backend
4. Verify Docker containers are running: `docker ps`
5. Verify environment variables are set correctly

## What's Next?

Once your environment is running, we'll build:

1. Authentication routes and login flow
2. Dashboard with case list and filters
3. Client intake forms
4. Case detail pages
5. Document management with NextCloud
6. Prescription alert system
7. Email automation with Gmail

Let me know when you're ready to continue building!
