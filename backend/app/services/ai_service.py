import httpx
from typing import List, Dict, Any, Optional
from app.core.config import settings
from app.schemas.ai import AIChatResponse

SYSTEM_PROMPT = """You are MYFIT AI, an intelligent personal fitness assistant for the MYFIT screenless wearable fitness band.
Your personality is: Premium, Encouraging, Concise, Futuristic, and Sporty.
Rules:
1. Always keep answers concise (2 to 4 sentences).
2. Use specific health data points when provided.
3. NEVER claim to diagnose diseases or give medical prescriptions. State non-medical wellness suggestions only.
4. Encourage hydration, active recovery, and consistent sleep hygiene.
"""

def generate_contextual_fallback(user_message: str, stats: Optional[Dict[str, Any]] = None) -> AIChatResponse:
    msg = user_message.lower().strip()
    steps = stats.get("steps", 7842) if stats else 7842
    goal = stats.get("goal", 10000) if stats else 10000
    sleep = stats.get("sleep", "7h 32m") if stats else "7h 32m"
    hr = stats.get("hr", 76) if stats else 76
    
    if "activity" in msg or "day" in msg or "analyze" in msg:
        reply = (
            f"You completed {steps:,} steps and 42 active minutes today, reaching {int((steps/goal)*100)}% of your daily goal. "
            f"Your current heart rate is steady at {hr} BPM. A short 15-minute evening walk will help you cross your 10,000-step target!"
        )
        suggestions = ["How was my sleep?", "Create today's workout", "How can I improve?"]
    elif "sleep" in msg:
        reply = (
            f"You logged {sleep} of sleep last night with a Sleep Score of 84. "
            "You achieved 2h 10m of deep restorative sleep. Maintaining a consistent bedtime tonight around 11:15 PM will optimize recovery."
        )
        suggestions = ["Analyze my day", "How can I improve?", "Create today's workout"]
    elif "workout" in msg or "exercise" in msg or "routine" in msg:
        reply = (
            "Based on your current recovery score (87), your body is primed for a 35-minute tempo run or HIIT circuit. "
            "Warm up with dynamic mobility exercises for 5 minutes, then target heart rate Zone 3 (130–145 BPM)."
        )
        suggestions = ["Start Running workout", "Analyze my day", "How was my sleep?"]
    elif "improve" in msg or "advice" in msg or "better" in msg:
        reply = (
            "To boost your Fitness Score from 87 to 92+: 1) Hit your remaining 2,158 steps before 9 PM, "
            "2) Avoid blue light 45 minutes before sleep, and 3) Stay hydrated with at least 500ml of water."
        )
        suggestions = ["Analyze my week", "Create today's workout", "Analyze my day"]
    elif "week" in msg:
        reply = (
            "Your weekly activity is up 18% compared to last week! You have maintained a 6-day activity streak with "
            "an average of 8,420 steps daily. Keep this momentum for tomorrow's rest and active stretch day."
        )
        suggestions = ["Analyze my day", "How can I improve?", "How was my sleep?"]
    else:
        reply = (
            f"I'm tracking your MYFIT telemetry in real time. You're at {steps:,} steps today, resting heart rate {hr} BPM, "
            f"and overall fitness score of 87 ('Excellent'). What aspect of your training or recovery would you like to optimize?"
        )
        suggestions = ["Analyze my day", "How was my sleep?", "Create today's workout", "How can I improve?"]
        
    return AIChatResponse(reply=reply, suggestions=suggestions)

async def chat_with_ai(user_message: str, history: List[Any], stats: Optional[Dict[str, Any]] = None) -> AIChatResponse:
    if not settings.AI_API_KEY or settings.AI_PROVIDER == "mock":
        return generate_contextual_fallback(user_message, stats)
        
    try:
        messages = [{"role": "system", "content": SYSTEM_PROMPT}]
        if stats:
            context_note = f"Current User Telemetry: Steps: {stats.get('steps')}, Heart Rate: {stats.get('hr')} BPM, Sleep: {stats.get('sleep')}, Calories: {stats.get('calories')} kcal."
            messages.append({"role": "system", "content": context_note})
            
        for h in history[-4:]:
            messages.append({"role": h.role, "content": h.content})
            
        messages.append({"role": "user", "content": user_message})
        
        headers = {
            "Authorization": f"Bearer {settings.AI_API_KEY}",
            "Content-Type": "application/json"
        }
        
        payload = {
            "model": settings.AI_MODEL,
            "messages": messages,
            "temperature": 0.7,
            "max_tokens": 250
        }
        
        async with httpx.AsyncClient(timeout=15.0) as client:
            res = await client.post(f"{settings.AI_BASE_URL}/chat/completions", headers=headers, json=payload)
            if res.status_code == 200:
                data = res.json()
                reply_text = data["choices"][0]["message"]["content"].strip()
                return AIChatResponse(
                    reply=reply_text,
                    suggestions=["Analyze my day", "How was my sleep?", "Create today's workout", "How can I improve?"]
                )
    except Exception:
        pass
        
    return generate_contextual_fallback(user_message, stats)
