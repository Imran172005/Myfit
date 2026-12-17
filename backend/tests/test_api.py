import pytest
import httpx
from app.main import app

@pytest.mark.asyncio
async def test_root_endpoint():
    async with httpx.AsyncClient(transport=httpx.ASGITransport(app=app), base_url="http://test") as client:
        res = await client.get("/")
        assert res.status_code == 200
        data = res.json()
        assert data["app"] == "MYFIT API"
        assert data["version"] == "1.0.0"

@pytest.mark.asyncio
async def test_auth_and_health_flow():
    async with httpx.AsyncClient(transport=httpx.ASGITransport(app=app), base_url="http://test") as client:
        # Register user
        reg_payload = {
            "name": "Imran Test",
            "email": "imran_test@myfit.io",
            "password": "strongpassword123"
        }
        res = await client.post("/api/auth/register", json=reg_payload)
        # 200 or 400 if already exists
        if res.status_code == 200:
            token = res.json()["access_token"]
        else:
            login_res = await client.post("/api/auth/login", json={"email": reg_payload["email"], "password": reg_payload["password"]})
            token = login_res.json()["access_token"]

        headers = {"Authorization": f"Bearer {token}"}

        # Health today summary
        health_res = await client.get("/api/health/today", headers=headers)
        assert health_res.status_code == 200
        health_data = health_res.json()
        assert "fitness_score" in health_data
        assert "steps" in health_data
        assert "current_heart_rate" in health_data

        # Post BLE health record
        telemetry = {
            "heart_rate": 78,
            "spo2": 99,
            "steps": 8120,
            "calories": 1940,
            "distance": 5.8,
            "battery": 80
        }
        post_res = await client.post("/api/health", json=telemetry, headers=headers)
        assert post_res.status_code == 200

        # Steps weekly
        steps_res = await client.get("/api/steps/weekly", headers=headers)
        assert steps_res.status_code == 200
        assert "streak_days" in steps_res.json()

        # Workouts list
        workouts_res = await client.get("/api/workouts", headers=headers)
        assert workouts_res.status_code == 200
        assert len(workouts_res.json()) >= 1

        # Sleep today
        sleep_res = await client.get("/api/sleep/today", headers=headers)
        assert sleep_res.status_code == 200
        assert "sleep_score" in sleep_res.json()

        # Band status
        band_res = await client.get("/api/band", headers=headers)
        assert band_res.status_code == 200

        # AI Chat
        ai_res = await client.post("/api/ai/chat", json={"message": "How was my activity today?"}, headers=headers)
        assert ai_res.status_code == 200
        assert len(ai_res.json()["reply"]) > 10
