# Assessment coverage

| Assessment | Implementation/evidence |
|---|---|
| 01 Frontend | Responsive Next.js dashboard in `web/src/app/page.tsx` |
| 02 REST APIs | Express v1 routes in `apps/api/src/app.js` |
| 03 Ledger DB | PostgreSQL constraints and indexes in `infra/migrations/001_fincore.sql` |
| 04 Identity | Login simulation and role model; replace demo token before real deployment |
| 05 Python calculations | Decimal fee and rounding endpoints in analytics service |
| 06 Risk analytics | Synthetic transaction risk score endpoint |
| 07 Transfers | Idempotency keys, insufficient-funds checks, reversal, and balanced state changes |
| 08 Integrations | Signed integration must use sandbox provider; webhook deduplication route provided |
| 09 Containers | Dockerfiles and Compose stack |
| 10 Change governance | Git branch/tag policy and semantic commit workflow documented below |
| 11 CI/CD | GitHub Actions workflow |
| 12 Testing | API, analytics, invalid input, duplicate event, and idempotency tests |
| 13 API contracts | Swagger for FastAPI and README/API route descriptions |
| 14 Deployment/recovery | Compose, health checks, migration, backup evidence procedure |
| 15 Incident simulation | Reproduce duplicate/reversal with API tests and audit records |

## Non-production limitations
- Demo auth uses explicit simulation tokens; it does not provide MFA or refresh/revocation.
- API state is in memory. The PostgreSQL schema is migration-ready but not yet wired to every route.
- Provider integration is a sandbox contract, not a live third-party account.
- Deployment HTTPS and DNS require an external host.
