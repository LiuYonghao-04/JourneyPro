# JourneyPro

JourneyPro is now organized as a single monorepo that keeps the three original
projects in separate top-level directories.

## Repository Layout

```text
JourneyPro/
  frontend/   Vue 3 + Vite client
  api/        Node.js + Express application API
  backend/    OSRM routing backend
```

## Original Repositories

- `frontend/` was imported from `git@github.com:LiuYonghao-04/JourneyPro-frontend.git`
- `api/` was imported from `git@github.com:LiuYonghao-04/JourneyPro-API.git`
- `backend/` was imported from `git@github.com:LiuYonghao-04/JourneyPro-backend.git`

The imports were done with `git subtree`, so the original commit histories are
still available from this repository.

## Quick Start

### Frontend

```bash
cd frontend
npm install
npm run dev
```

See `frontend/README.md` for the full frontend notes.

### API

```bash
cd api
npm install
copy .env.example .env
npm run dev
```

See `api/README.md` for environment variables, database setup, maintenance
scripts, and API details.

### Routing Backend

```bash
cd backend
```

See `backend/README.md` for OSRM build, Docker, preprocessing, and runtime
instructions.

## Working With This Monorepo

Run Git commands from the repository root:

```bash
git status
git log --oneline --graph --decorate --all
```

If the old split repositories continue to change, future updates can be pulled
into the matching directory with `git subtree pull`.

## Deployment

Docker Compose deployment files are included at the repository root.

```bash
cp .env.production.example .env
docker compose up -d --build
```

See `deploy/README.md` for the full production checklist, required environment
variables, database import notes, and OSRM options.
