# Quick Setup Guide

## Database Setup Options

### Option 1: Docker (Recommended - Easiest)

1. **Start Docker Desktop** (if not already running)

2. **Run PostgreSQL container:**
   ```bash
   docker run --name movie-db -e POSTGRES_PASSWORD=postgres -e POSTGRES_DB=movies_db -p 5432:5432 -d postgres:17
   ```

3. **Verify it's running:**
   ```bash
   docker ps
   ```

### Option 2: Local PostgreSQL Installation

1. **Download PostgreSQL** from https://www.postgresql.org/download/windows/
2. **Install** with default settings
3. **Set password** to `postgres` (or update DATABASE_URL in `.env`)
4. **Create database:**
   ```sql
   CREATE DATABASE movies_db;
   ```

### Option 3: Cloud Database (Free Tier)

- **Supabase**: https://supabase.com (free PostgreSQL)
- **Neon**: https://neon.tech (free PostgreSQL)
- **Render**: Free PostgreSQL (30 days)

Update `DATABASE_URL` in `backend/.env` with your cloud database URL.

## Current Configuration

✅ **TMDB API Key**: Configured  
✅ **OpenAI API Key**: Configured  
✅ **Widget URL**: Set to `http://localhost:5173`  
⚠️ **Database**: Needs to be set up (see options above)

## After Database Setup

1. **Run migrations:**
   ```bash
   cd backend
   npm run migrate
   ```

2. **Start backend:**
   ```bash
   npm run dev
   ```

3. **Start frontend** (in another terminal):
   ```bash
   cd frontend
   npm run dev
   ```

## Testing

Once both servers are running:

- **Backend Health**: http://localhost:3001/health
- **Frontend Widgets**: http://localhost:5173
- **MCP Endpoint**: http://localhost:3001/mcp/messages

## Troubleshooting

**Database connection errors?**
- Verify PostgreSQL is running
- Check DATABASE_URL in `backend/.env`
- Ensure port 5432 is not blocked

**Port already in use?**
- Change PORT in `backend/.env` to another port (e.g., 3002)

