# TRAVELGENIE AI — Multilingual Hotel Concierge Bot

Premium multilingual AI concierge + travel planner + bookings + provider dashboard.

## Folder structure

- `frontend/`: React (Vite) + Tailwind + Framer Motion
- `backend/`: FastAPI + SQLAlchemy (async) + seed data

## Run locally

### Backend

```bash
cd backend
python -m venv .venv
.\.venv\Scripts\activate
pip install -r requirements.txt
copy .env.example .env
uvicorn main:app --reload --port 8000
```

### Frontend

```bash
cd frontend
npm install
copy .env.example .env
npm run dev
```

Open `http://localhost:5173`.

## Deployment (Vercel + Render)

- **Frontend (Vercel)**: import `frontend/` as the root; set env `VITE_API_URL` to your Render backend URL.
- **Backend (Render)**:
  - Build: `pip install -r requirements.txt`
  - Start: `uvicorn main:app --host 0.0.0.0 --port $PORT`
  - Set env vars from `backend/.env.example`, and set `DATABASE_URL` to Supabase Postgres.

