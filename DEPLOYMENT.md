# Smart Campus Management - Deployment Guide (FREE)

This guide deploys the Smart Campus Management application to Render using the **free tier** - no credit card required.

## Overview

The application consists of three components:
- **Backend**: FastAPI (Python) - Render Web Service (free plan)
- **Frontend**: React/Vite - Render Static Site (free, no compute)
- **Database**: PostgreSQL - **Neon** (neon.com), free and permanent, no credit card required

Why Neon instead of Render Postgres?
- Render free Postgres **expires 30 days after creation**.
- Neon free Postgres is **permanent** and requires **no credit card**.

---

## Prerequisites

1. GitHub account
2. Render account (https://render.com)
3. Code pushed to GitHub (already done on `main`)

---

## Step 1: Create a free database on Neon

1. Go to https://neon.com and sign up (no credit card required)
2. Click **Create Project** -> name it `smart-campus-management`
3. In the project dashboard, open the **Connection Details** panel and copy the **Connection string**
   it looks like:
   ```
   postgresql://neondb_user:password@ep-xyz.region.aws.neon.tech/neondb?sslmode=require
   ```
4. Keep this string - you will paste it into Render in Step 3

---

## Step 2: Deploy on Render (Blueprint)

Render reads the single `render.yaml` at the repo root and creates both services.

1. Go to https://render.com and sign in with GitHub
2. Click **"New +"** -> **"Blueprint"**
3. Connect the repository: `abzalsoudagar/smart-campus-management`
4. Render detects the blueprint and shows the plan:
   - `smart-campus-management-backend` (web service, free, Python)
   - `smart-campus-management-frontend` (static site, free)
5. **Important:** do NOT add a credit card or choose any paid plan.
   - The backend is on the Free plan (`plan: free`) - no payment info needed.
   - The frontend is a Static Site - no compute plan at all (always free).
6. Click **Apply**

---

## Step 3: Enter the database URL

The blueprint marks `DATABASE_URL` as `sync: false`, so Render will NOT auto-fill it.

1. In the Render dashboard, open the backend service: `smart-campus-management-backend`
2. Go to **Environment** (left sidebar) and fill in the prompt:
   - `DATABASE_URL` = the Neon connection string from Step 1
3. Click **Save Changes** (Render redeploys automatically)

---

## Step 4: Verify deployment

1. Visit **`https://smart-campus-management-frontend.onrender.com`**
2. Check backend health: **`https://smart-campus-management-backend.onrender.com/health`**
   (should return `"status": "healthy"`)
3. Log in with the demo credentials:
   - **Student**: `student01@gmu.edu` / `student123`
   - **Faculty**: `dr.sharma@gmu.edu` / `faculty123`
   - **Admin**: `admin@gmu.edu` / `admin123`

(Note: Render free web services sleep after 15 min idle. The first request after sleep takes 30-60 seconds to wake up.)

---

## Troubleshooting

### "Payment info required" prompt
This only appears if you:
- Choose a paid compute plan (e.g. `0.5c-512mb`) instead of Free - do NOT
- Create a paid workspace plan - do NOT
- Exceed the free-tier limits (5 GB bandwidth or build minutes) - unlikely for a demo

The free tier (Free plan backend + Static Site frontend) requires no credit card.

### Backend logs show a database error
- Confirm `DATABASE_URL` is set in the backend service (Step 3)
- The Neon connection string must include `sslmode=require`
- Render logs should show `Tables created successfully!` then `Uvicorn running`

### Frontend shows blank page
- Open browser console (F12) for errors
- Verify `VITE_API_BASE_URL` in the frontend service matches the real backend URL
  (it is hardcoded in the blueprint; if your backend name differs, update it in the dashboard)
- Hard refresh: Ctrl + Shift + R

### Frontend routes 404 on refresh
- The `routes:` rewrite to `/index.html` in the blueprint handles this automatically
- If you see a 404, verify the static site was created from the root `render.yaml`
