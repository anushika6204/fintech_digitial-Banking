const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const { randomUUID } = require("crypto");

const app = express();
app.disable("x-powered-by");
app.use(helmet());
app.use(cors());
app.use(express.json({ limit: "100kb" }));

const balances = new Map([["customer-a", 12500], ["customer-b", 400]]);
const idempotency = new Map();
const providerEvents = new Map();
const transfers = [];
const audit = [];

function error(res, status, code, message, requestId) {
  return res.status(status).json({ error: { code, message, requestId } });
}

app.use((req, res, next) => {
  req.requestId = req.header("X-Request-ID") || randomUUID();
  res.setHeader("X-Request-ID", req.requestId);
  next();
});

app.get("/health/live", (_req, res) => res.json({ status: "ok", service: "fincore-api" }));
app.get("/health/ready", (_req, res) => res.json({ status: "ready", dependencies: ["memory"] }));

app.post("/v1/auth/login", (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) return error(res, 400, "VALIDATION_ERROR", "Email and password are required", req.requestId);
  return res.json({ accessToken: "simulation-token", refreshToken: "simulation-refresh", user: { email, role: "CUSTOMER" } });
});

app.get("/v1/accounts", (_req, res) => res.json({ data: [{ id: "customer-a", currency: "USD", balance: 12500, status: "active" }], pagination: { page: 1, limit: 20, total: 1 } }));

app.post("/v1/transfers", (req, res) => {
  const { fromAccountId, toAccountId, amount } = req.body || {};
  const key = req.header("Idempotency-Key");
  if (!key) return error(res, 400, "IDEMPOTENCY_KEY_REQUIRED", "Idempotency-Key is required", req.requestId);
  if (!fromAccountId || !toAccountId || !Number.isInteger(amount) || amount <= 0) {
    return error(res, 400, "VALIDATION_ERROR", "Valid account IDs and a positive integer amount are required", req.requestId);
  }
  if (idempotency.has(key)) return res.status(200).json({ data: idempotency.get(key), idempotent: true });
  const from = balances.get(fromAccountId);
  const to = balances.get(toAccountId);
  if (from === undefined || to === undefined) return error(res, 404, "ACCOUNT_NOT_FOUND", "Account was not found", req.requestId);
  if (from < amount) return error(res, 422, "INSUFFICIENT_FUNDS", "The source account has insufficient funds", req.requestId);

  balances.set(fromAccountId, from - amount);
  balances.set(toAccountId, to + amount);
  const transfer = { id: randomUUID(), fromAccountId, toAccountId, amount, currency: "USD", state: "posted", createdAt: new Date().toISOString() };
  transfers.push(transfer);
  audit.push({ id: randomUUID(), action: "TRANSFER_POSTED", entityId: transfer.id, requestId: req.requestId });
  idempotency.set(key, transfer);
  return res.status(201).json({ data: transfer });
});

app.get("/v1/transfers", (req, res) => {
  const page = Math.max(1, Number(req.query.page || 1));
  const limit = Math.min(100, Math.max(1, Number(req.query.limit || 20)));
  return res.json({ data: transfers.slice((page - 1) * limit, page * limit), pagination: { page, limit, total: transfers.length } });
});

app.post("/v1/provider/webhooks", (req, res) => {
  const eventId = req.body?.eventId;
  const type = req.body?.type;
  if (!eventId || !type) return error(res, 400, "VALIDATION_ERROR", "eventId and type are required", req.requestId);
  if (providerEvents.has(eventId)) return res.status(200).json({ data: { eventId, duplicate: true } });
  providerEvents.set(eventId, { eventId, type, receivedAt: new Date().toISOString() });
  audit.push({ id: randomUUID(), action: "WEBHOOK_RECEIVED", entityId: eventId, requestId: req.requestId });
  return res.status(202).json({ data: { eventId, duplicate: false } });
});

app.post("/v1/transfers/:id/reverse", (req, res) => {
  const transfer = transfers.find((item) => item.id === req.params.id);
  if (!transfer) return error(res, 404, "TRANSFER_NOT_FOUND", "Transfer was not found", req.requestId);
  if (transfer.state === "reversed") return res.status(200).json({ data: transfer });
  balances.set(transfer.fromAccountId, balances.get(transfer.fromAccountId) + transfer.amount);
  balances.set(transfer.toAccountId, balances.get(transfer.toAccountId) - transfer.amount);
  transfer.state = "reversed";
  audit.push({ id: randomUUID(), action: "TRANSFER_REVERSED", entityId: transfer.id, requestId: req.requestId });
  return res.json({ data: transfer });
});

app.get("/v1/audit", (_req, res) => res.json({ data: audit, pagination: { page: 1, limit: 20, total: audit.length } }));

app.use((req, res) => error(res, 404, "NOT_FOUND", `No route matches ${req.method} ${req.path}`, req.requestId));
app.use((err, req, res, _next) => {
  console.error(err);
  return error(res, 500, "INTERNAL_ERROR", "An unexpected error occurred", req.requestId);
});

module.exports = app;
