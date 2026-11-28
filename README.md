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

## Services

FinCore is made up of a few small services that work together:

- **Web App:** The Next.js frontend. Users view their wallet, transactions and dashboard here.
- **API:** The Node.js REST backend. It handles requests from the web app, manages wallet and transaction data, and talks to the database.
- **Analytics Service:** A Python service that processes transaction data and generates spending insights shown on the dashboard.
- **PostgreSQL:** The main database that stores users, wallets and transactions.
- **Redis:** A cache that serves frequently requested data quickly and keeps the app responsive.

## Environment Variables

Copy `.env.example` to `.env` and update the values before running the project.

## Testing

```bash
npm test
```

## Author

**Anushika**
GitHub: [anushika6204](https://github.com/anushika6204)
