from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def test_fee_calculation_uses_decimal_rounding():
    response = client.post("/v1/calculations/fee", json={"amount": "10.25", "fee_rate": "0.015"})
    assert response.status_code == 200
    assert response.json()["fee"] == "0.15"

def test_risk_score_labels_velocity_pattern():
    response = client.post("/v1/risk/score", json={"amount": "6000", "count_in_window": 12, "foreign_country": True})
    assert response.status_code == 200
    assert response.json()["risk_level"] == "high"

def test_invalid_fee_is_rejected():
    response = client.post("/v1/calculations/fee", json={"amount": "-1", "fee_rate": "0.015"})
    assert response.status_code == 422
