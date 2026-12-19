# Smart Campus Management - Deployment Guide

This guide walks you through deploying the Smart Campus Management application to Render for free hosting.

## Overview

The application consists of three components:
- **Backend**: FastAPI (Python) - Render Web Service
- **Frontend**: React/Vite - Render Web Service (static build)
- **Database**: PostgreSQL - Render Managed Database (free tier)

---

## Prerequisites

1. GitHub account
2. Render account (https://render.com)
3. Code pushed to GitHub (already done on `main`)

---

## Method A: Blueprint (render.yaml) - Recommended

Render supports deploying everything from a single `render.yaml` blueprint.

1. Go to https://render.com and sign in with GitHub
2. Click **"New +"** -> **"Blueprint"**
3. Connect the repository: `abzalsoudagar/smart-campus-management`
4. Render reads the blueprint files:
   - `backend/render.yaml` (backend web service + PostgreSQL database)
   - `frontend/render.yaml` (frontend web service)
5. Review the plan and click **Apply**
6. Wait for the build to finish (10-15 minutes)

> If Blueprint does not pick both services, use Method B instead.

---

## Method B: Manual setup (step by step)

### Step 1: Create the PostgreSQL database

1. In Render dashboard, click **"New +"** -> **"Database"**
2. Select **PostgreSQL**
3. Configure:
   - **Name**: `smart-campus-management-db`
   - **Database**: `smart_campus`
   - **User**: `smart_campus_user`
   - **Region**: Oregon (or closest to you)
   - **Instance Type**: Free
4. Click **Create Database**
5. Wait for it to be ready (a few minutes)

### Step 2: Deploy the backend

1. Click **"New +"** -> **"Web Service"**
2. Connect the repository: `abzalsoudagar/smart-campus-management`
3. Configure:
   - **Name**: `smart-campus-management-backend`
   - **Root Directory**: `backend`
   - **Runtime**: `Python`
   - **Branch**: `main`
   - **Build Command**: `pip install -r requirements.txt`
   - **Start Command**: `python init_db.py && uvicorn app.main:app --host 0.0.0.0 --port $PORT`
   - **Instance Type**: Free
4. Under **Environment Variables** (Advanced), add:
   - `SECRET_KEY`: generate a random string (e.g. `openssl rand -hex 32`)
   - `APP_ENV`: `production`
   - `API_BASE_URL`: `/api/v1`
   - `PYTHONPATH`: `.`
   - `DATABASE_URL`: copy the **Internal Database URL** from the database created in Step 1
     (or paste the full `postgresql://...` connection string)
5. Click **Create Web Service**
6. Note the URL: `https://smart-campus-management-backend.onrender.com`

### Step 3: Deploy the frontend

1. Click **"New +"** -> **"Web Service"**
2. Connect the same repository
3. Configure:
   - **Name**: `smart-campus-management-frontend`
   - **Root Directory**: `frontend`
   - **Runtime**: `Node`
   - **Branch**: `main`
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `npx serve -s dist -l $PORT`
   - **Instance Type**: Free
4. Under **Environment Variables** (Advanced), add:
   - `NODE_VERSION`: `20`
   - `VITE_API_BASE_URL`: `https://smart-campus-management-backend.onrender.com/api/v1`
5. Click **Create Web Service**

---

## Step 4: Verify deployment

1. Visit `https://smart-campus-management-frontend.onrender.com`
2. Log in with the demo credentials:
   - **Student**: `student01@gmu.edu` / `student123`
   - **Faculty**: `dr.sharma@gmu.edu` / `faculty123`
   - **Admin**: `admin@gmu.edu` / `admin123`
3. (Backend health check): `https://smart-campus-management-backend.onrender.com/health`

---

## Troubleshooting

### Build fails (backend)
- Check the build logs in the Render dashboard
- Ensure `requirements.txt` is complete and compatible with Python 3.11+

### Build fails (frontend)
- Check the build logs in the Render dashboard
- Ensure `package.json` is complete
- Clear the frontend build cache in Render (Settings -> Clear build cache) and redeploy

### Frontend shows blank page
- Open browser console (F12) for errors
- Verify `VITE_API_BASE_URL` points to your actual backend URL
- Hard refresh: Ctrl + Shift + R

### CORS errors / API calls fail
- The backend currently allows all origins (`*`) in `backend/app/main.py`
- Verify the frontend env var matches the backend URL exactly (including `/api/v1`)

### Database connection issues
- Link the database to the backend service (Render dashboard -> backend -> Environment -> DATABASE_URL)
- If using `render.yaml`, the `fromDatabase` block handles this automatically
- Confirm `init_db.py` ran at startup: backend logs should show "Tables created successfully!"

### Backend sleeps after inactivity
- Render free tier sleeps after ~15 minutes of no traffic. The first request after sleep takes 30-60 seconds to wake up. This is expected, not a bug.
