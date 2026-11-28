# FinCore

FinCore is a synthetic digital-wallet and ledger platform built for the 15-assessment learner brief.

## Run locally

Prerequisites: Node.js 22+, Python 3.13+, Docker optional.

```powershell
npm install
npm --prefix apps/api install
npm --prefix web install
python -m pip install -r apps/analytics/requirements.txt
npm test
npm run dev
```

## Docker

```powershell
docker compose -f infra/docker-compose.yml up --build
```

Services:
- Web: http://localhost:3000
- API: http://localhost:3001
- Analytics: http://localhost:8000/docs
- PostgreSQL: localhost:5432
- Redis: localhost:6379

The API currently uses in-memory state for a zero-infrastructure demo. PostgreSQL is the designed production system of record; schema and migration are in `infra/migrations/001_fincore.sql`.
