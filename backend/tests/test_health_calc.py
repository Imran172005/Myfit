import pytest
from app.services.health_service import calculate_fitness_score

def test_calculate_fitness_score_baseline():
    result = calculate_fitness_score(steps=7842, goal_steps=10000, sleep_minutes=452, workout_minutes=32)
    assert result["overall"] >= 80
    assert result["label"] in ["Great", "Excellent"]
    assert "activity" in result["breakdown"]
    assert "sleep" in result["breakdown"]
    assert "workout" in result["breakdown"]
    assert "consistency" in result["breakdown"]

def test_calculate_fitness_score_low_activity():
    result = calculate_fitness_score(steps=1000, goal_steps=10000, sleep_minutes=300, workout_minutes=0)
    assert result["overall"] < 75
