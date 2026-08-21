# TaskFlow

**Organize your work. Ship what matters.**

TaskFlow is a full-stack task management app with a Kanban board, list view, and live analytics dashboard — built to explore a complete production workflow: authentication, testing, containerization, CI/CD, and deployment.

🔗 **Live demo:** https://taskflow-git-main-mehak-sharma.vercel.app
📡 **API:** https://taskflow-ecct.onrender.com/docs

> Note: the backend is hosted on Render's free tier, which spins down after inactivity. The first request after idle can take 30–50 seconds to wake up — that's expected, not a bug.

---

## Features

- 🔐 **JWT authentication** — secure signup/login, protected routes
- 📋 **List view** — quick task CRUD with priority tags
- 🗂️ **Kanban board** — drag-and-drop task management across status columns
- 📊 **Dashboard analytics** — live charts for completion rate and tasks by priority
- 🌗 **Dark mode** — theme toggle with persisted preference
- 📱 **Fully responsive** — tested across mobile, tablet, and desktop
- ✨ **Polished UI** — 3D tilt effects, particle backgrounds, scroll reveals, skeleton loaders

## Tech Stack

**Frontend:** React, Vite, Tailwind CSS, React Router, Axios, Recharts
**Backend:** FastAPI, SQLAlchemy, SQLite, JWT (python-jose), Passlib/bcrypt
**Testing:** Pytest (backend), 12+ unit/integration tests
**DevOps:** Docker, Docker Compose, GitHub Actions CI
**Deployment:** Render (backend), Vercel (frontend)

## Architecture
┌───────────────────┐ HTTPS ┌──────────────────┐
│ React (Vite) │ ─────────────────────▶│ FastAPI │
│ Vercel │◀───────────────────── │ Render │
└───────────────────┘ JSON + JWT └──────────────────┘
│
▼
┌──────────────┐
│ SQLite │
└──────────────┘

## Screenshots

**Landing Page**
![Landing](./docs/screenshots/landing.png)

**Features Section**
![Features](./docs/screenshots/features.png)

**How It Works**
![How It Works](./docs/screenshots/howitworks.png)

**List View**
![Tasks](./docs/screenshots/tasks.png)

**Kanban Board**
![Kanban Board](./docs/screenshots/kanban.png)

**Dashboard**
![Dashboard](./docs/screenshots/dashboard.png)

## Running Locally

### With Docker (recommended)

```bash
git clone https://github.com/MEHAKSHARMA2701/taskflow.git
cd taskflow
docker-compose up --build
```

Frontend: http://localhost:5173
Backend: http://localhost:8000

### Manual setup

**Backend**
```bash
cd backend
python -m venv venv
venv\Scripts\activate       # Windows
pip install -r requirements.txt
uvicorn app.main:app --reload
```

**Frontend**
```bash
cd frontend
npm install
npm run dev
```

## Running Tests

```bash
cd backend
pytest
```

CI runs this automatically on every push via GitHub Actions — see the badge below.

## CI Status

![CI](https://github.com/MEHAKSHARMA2701/taskflow/actions/workflows/ci.yml/badge.svg)

## License

MIT