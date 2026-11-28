# FinCore
# FinCore – Digital Banking Platform

FinCore is a digital wallet and ledger platform. Users can manage their wallet, record transactions and view spending insights on an analytics dashboard. I built this project to practise full-stack development with a web app, an API, an analytics service and a database working together.

## Features

- Digital wallet and transaction ledger
- Analytics dashboard for spending insights
- REST API for wallet and transaction data
- Database migrations for PostgreSQL
- Docker setup to run everything with one command
- Automated tests and a CI workflow with GitHub Actions

## Tech Stack

- **Frontend:** Next.js (TypeScript)
- **Backend:** Node.js REST API
- **Analytics:** Python service
- **Database:** PostgreSQL
- **Cache:** Redis
- **DevOps:** Docker, GitHub Actions

## Project Structure

```
apps/       Backend API and analytics service
web/        Next.js frontend
docs/       Project documentation
infra/      Docker and infrastructure files
tests/      Automated tests
```

## Getting Started

### Prerequisites

- Node.js 22+
- Python 3.13+
- Docker (optional)

### Run locally

```bash
npm install
npm --prefix apps/api install
npm --prefix web install
python -m pip install -r apps/analytics/requirements.txt
npm test
npm run dev
```

### Run with Docker

```bash
docker compose -f infra/docker-compose.yml up --build
```

### Services

| Service    | URL                        |
|------------|----------------------------|
| Web        | http://localhost:3000      |
| API        | http://localhost:3001      |
| Analytics  | http://localhost:8000/docs |
| PostgreSQL | localhost:5432             |
| Redis      | localhost:6379             |

## Environment Variables

Copy `.env.example` to `.env` and update the values before running the project.

## Testing

```bash
npm test
```

## Author

**Anushika**
GitHub: [anushika6204](https://github.com/anushika6204)
