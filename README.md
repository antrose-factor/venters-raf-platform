# Venters RAF Case Management Platform

## Overview
Custom RAF (Road Accident Fund) case management platform for Venters Incorporated, a South African law firm specializing in RAF claims.

## Project Structure

```
venters-raf-platform/
├── backend/          # Node.js + Express API
├── frontend/         # React + TypeScript SPA
└── docker-compose.yml
```

## Technology Stack

### Backend
- Node.js + Express.js
- MongoDB + Mongoose
- TypeScript
- JWT Authentication
- Bull (job queue for scheduled tasks)

### Frontend
- React 18 + TypeScript
- Vite
- TanStack Query (React Query)
- Zustand (state management)
- TailwindCSS + shadcn/ui
- React Router v6

### Integrations
- NextCloud API (file storage)
- Gmail API (email management)
- Twilio (SMS alerts)
- Google OAuth 2.0 (SSO)

## Development Setup

### Prerequisites
- Node.js 18+ and npm
- MongoDB (via Docker or local)
- Docker & Docker Compose (optional but recommended)

### Quick Start

1. **Backend Setup:**
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your credentials
npm run dev
```

2. **Frontend Setup:**
```bash
cd frontend
npm install
npm run dev
```

3. **Using Docker (Recommended):**
```bash
docker-compose up -d
```

## Phase 1 Features

### Core Platform Foundation
- ✅ Visual CRM Dashboard (firm, attorney, case views)
- ✅ Digital Client Intake System
- ✅ Case-Centric File Actions (NextCloud-backed)

### RAF & Court Automation
- ✅ Assisted Follow-Up Engine
- ✅ Correspondence Tracking
- ✅ Template & Automation Management

### Prescription & Deadline Intelligence
- ✅ Date Calculation & Monitoring
- ✅ Multi-Level Alert System
- ✅ Dashboard & Reporting
- ✅ Alert Configuration

### Work & Activity Capture
- ✅ Automatic Activity Capture
- ✅ Optional Manual Activity Logging
- ✅ Activity Timeline & Case History
- ✅ Firm-Wide Activity Dashboard

### Structured Case & Evidence Registry
- ✅ Data Model & Structure
- ✅ Metadata-First Philosophy

## Security & Compliance
- POPIA compliant (SA data protection)
- LPC compliant (Legal Practice Council)
- Data encryption at rest and in transit
- Role-based access control (RBAC)
- Comprehensive audit trails

## License
Proprietary - © 2026 Venters Incorporated

## Support
For issues or questions, contact the development team.
