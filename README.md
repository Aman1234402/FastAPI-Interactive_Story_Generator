# FastAPI-Interactive_Story_Generator

Full-stack interactive story generator built with React, Vite, FastAPI, SQLAlchemy, and Groq.

## Project structure

- `frontend/` - React user interface
- `backend/` - FastAPI API and story-generation background jobs

## Prerequisites

- Node.js 20 or newer
- Python 3.13
- `uv`
- A Groq API key

## Backend setup

Create `backend/.env`:

```env
DATABASE_URL=sqlite:///./database.db
ALLOWED_ORIGINS=http://localhost:5173
GROQ_API_KEY=your_groq_api_key
```

From the project root:

```powershell
cd backend
uv sync
uv run uvicorn main:app --reload
```

The API is available at `http://localhost:8000`, with documentation at `http://localhost:8000/docs`.

## Frontend setup

In a separate terminal, from the project root:

```powershell
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`.

The Vite development server proxies `/api` requests to `http://localhost:8000`.

## Commands

Frontend:

```powershell
npm run dev
npm run build
npm run lint
```

Backend:

```powershell
uv run uvicorn main:app --reload
```
