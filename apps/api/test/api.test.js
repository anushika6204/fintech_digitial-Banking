const test = require("node:test");
const assert = require("node:assert");
const request = require("supertest");
const app = require("../src/app");

test("health endpoint reports readiness", async () => {
  const response = await request(app).get("/health/ready");
  assert.equal(response.status, 200);
  assert.equal(response.body.status, "ready");
});

test("transfer succeeds and is idempotent", async () => {
  const first = await request(app).post("/v1/transfers").set("Idempotency-Key", "test-key-1").send({ fromAccountId: "customer-a", toAccountId: "customer-b", amount: 100 });
  assert.equal(first.status, 201);
  const second = await request(app).post("/v1/transfers").set("Idempotency-Key", "test-key-1").send({ fromAccountId: "customer-a", toAccountId: "customer-b", amount: 100 });
  assert.equal(second.status, 200);
  assert.equal(second.body.idempotent, true);
});

test("invalid transfer uses consistent error format", async () => {
  const response = await request(app).post("/v1/transfers").set("Idempotency-Key", "bad-key").send({ amount: -1 });
  assert.equal(response.status, 400);
  assert.equal(response.body.error.code, "VALIDATION_ERROR");
});

test("duplicate webhook is deduplicated", async () => {
  const payload = { eventId: "evt-duplicate", type: "payment.settled" };
  await request(app).post("/v1/provider/webhooks").send(payload);
  const duplicate = await request(app).post("/v1/provider/webhooks").send(payload);
  assert.equal(duplicate.status, 200);
  assert.equal(duplicate.body.data.duplicate, true);
});

test("insufficient funds is rejected safely", async () => {
  const response = await request(app).post("/v1/transfers").set("Idempotency-Key", "insufficient-key").send({ fromAccountId: "customer-b", toAccountId: "customer-a", amount: 999999 });
  assert.equal(response.status, 422);
  assert.equal(response.body.error.code, "INSUFFICIENT_FUNDS");
});

test("transfer reversal is repeatable", async () => {
  const created = await request(app).post("/v1/transfers").set("Idempotency-Key", "reverse-key").send({ fromAccountId: "customer-a", toAccountId: "customer-b", amount: 50 });
  const first = await request(app).post(`/v1/transfers/${created.body.data.id}/reverse`);
  const second = await request(app).post(`/v1/transfers/${created.body.data.id}/reverse`);
  assert.equal(first.status, 200);
  assert.equal(second.status, 200);
  assert.equal(second.body.data.state, "reversed");
});
