# Incident simulation

## Scenario
Duplicate webhook replay, insufficient funds, and transfer reversal.

## Timeline
1. A transfer is submitted with `Idempotency-Key: incident-1`.
2. The request is repeated; the API returns the original result and marks it idempotent.
3. The same provider event ID is replayed; the provider-event set rejects duplicate processing.
4. An over-limit transfer is attempted and returns `INSUFFICIENT_FUNDS`.
5. A posted transfer is reversed once; a second reversal is harmless.

## Proof
Run `npm --prefix apps/api test`. The suite proves duplicate webhook and idempotent transfer behavior.

## Root cause and prevention
The failure class is missing or reused deduplication state. Prevention: persist idempotency keys and provider event IDs, enforce unique constraints, process mutations inside a database transaction, and lock affected accounts or use optimistic version checks.
