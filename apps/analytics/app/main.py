from decimal import Decimal, ROUND_HALF_UP
from fastapi import FastAPI
from pydantic import BaseModel, Field

app = FastAPI(title="FinCore Analytics", version="1.0.0")

CENT = Decimal("0.01")

class FeeRequest(BaseModel):
    amount: Decimal = Field(gt=0, decimal_places=2)
    fee_rate: Decimal = Field(default=Decimal("0.015"), ge=0, le=1)

class RiskTransaction(BaseModel):
    amount: Decimal = Field(gt=0)
    count_in_window: int = Field(default=1, ge=1)
    foreign_country: bool = False

@app.get("/health/live")
def live():
    return {"status": "ok", "service": "fincore-analytics"}

@app.post("/v1/calculations/fee")
def calculate_fee(request: FeeRequest):
    fee = (request.amount * request.fee_rate).quantize(CENT, rounding=ROUND_HALF_UP)
    total = (request.amount + fee).quantize(CENT, rounding=ROUND_HALF_UP)
    return {"amount": str(request.amount), "fee": str(fee), "total": str(total), "rounding": "ROUND_HALF_UP"}

@app.post("/v1/risk/score")
def risk_score(transaction: RiskTransaction):
    score = 0
    if transaction.amount >= Decimal("5000"):
        score += 35
    if transaction.count_in_window >= 10:
        score += 40
    if transaction.foreign_country:
        score += 25
    level = "high" if score >= 70 else "medium" if score >= 40 else "low"
    return {
        "risk_score": score,
        "risk_level": level,
        "advisory": "Decision support only; not proof of fraud.",
    }
