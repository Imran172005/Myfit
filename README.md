# MYFIT — AI Smart Fitness Band Mobile App & Backend

A complete, production-grade mobile application and cloud backend for a custom screenless smart fitness band (Nordic nRF52832/nRF52840).

---

## ⚡ Overview

The physical MYFIT band has **NO DISPLAY**. All information is calculated and visualized inside the mobile application via Bluetooth Low Energy (BLE).

- **Brand Tagline**: *"Your health. Your data. Your progress."*
- **Theme**: Dark futuristic fitness theme (`#070B14`, `#101827`, `#6C63FF`, `#00D9FF`, `#35D07F`, `#FF5C7A`)
- **Typography & Geometry**: Inter sans-serif, 20–24px card radius, 8px spacing system, glassmorphism overlays
- **Zero-Hardware Demo Mode**: Integrated hardware simulator transmitting continuous 11-byte binary packets matching the hardware specification

---

## 📐 Bluetooth Low Energy (BLE) Specification

### Centralized Service & Characteristic UUIDs
- **Primary Service UUID**: `0000fff0-0000-1000-8000-00805f9b34fb`
- **Heart Rate**: `0000fff1-0000-1000-8000-00805f9b34fb`
- **SpO₂**: `0000fff2-0000-1000-8000-00805f9b34fb`
- **Steps**: `0000fff3-0000-1000-8000-00805f9b34fb`
- **Calories**: `0000fff4-0000-1000-8000-00805f9b34fb`
- **Distance**: `0000fff5-0000-1000-8000-00805f9b34fb`
- **Battery**: `0000fff6-0000-1000-8000-00805f9b34fb`
- **Command & Control**: `0000fff7-0000-1000-8000-00805f9b34fb` (supports `0x01` vibration for Find My Band, `0x02` sync trigger)

### 11-Byte Binary Packet Structure
```
+--------+--------+------------+------------+------------+---------+
| Byte 0 | Byte 1 | Bytes 2–4  | Bytes 5–6  | Bytes 7–9  | Byte 10 |
+--------+--------+------------+------------+------------+---------+
| HR     | SpO₂   | Steps      | Calories   | Distance   | Battery |
| (BPM)  | (%)    | (uint24)   | (kcal)     | (Meters)   | (%)     |
+--------+--------+------------+------------+------------+---------+
```

---

## 📱 Mobile App Screens

1. **Splash Screen**: Animated pulse ring around MYFIT logo and tagline.
2. **Onboarding**: 3 interactive slides ("Know Your Body", "Connected to Your Life", "Train Smarter").
3. **Authentication**: Login, Register, Forgot Password, Google Auth UI, and validation.
4. **Band Setup**: Bluetooth radar wave scan animation, discovered device cards, and pairing handshake.
5. **Home Dashboard**:
   - Good Morning, [Name] 👋 + Live Band Status Indicator
   - Hero Circular Fitness Score (87 / 100 "Excellent" with Activity, Sleep, Workout, Consistency breakdown)
   - Glowing AI Daily Insight Banner
   - Health Cards: Heart Rate (❤️ 76 BPM), SpO₂ (🫁 98%), Steps (👣 7,842 / 10,000 progress bar), Calories (🔥 1,820 kcal), Distance (🏃 5.6 km), Sleep (🌙 7h 32m)
6. **Detail Subscreens**:
   - `/health/heart-rate`: 24-hour bezier SVG line chart, filter tabs (Today, Week, Month), resting/min/max HR, non-medical disclaimer
   - `/health/spo2`: SpO₂ history curve, optical estimate notice
   - `/health/steps`: Hourly bar chart and weekly Mon-Sun comparison
   - `/health/sleep`: Horizontal segmented sleep stage timeline (Deep 2h 10m, Light 4h 42m, Awake 40m)
   - `/health/calories`: BMR resting vs active vs workout burn breakdown
7. **Activity Analytics**: 6-day streak banner, volume charts, active minutes.
8. **Workout Hub**:
   - Activity categories (Running, Walking, Cycling, Gym, HIIT, Yoga, Other)
   - Active workout HUD (Large numbers, Timer, Heart Rate, Distance, Pace, Calories, Steps, Pause/Resume/Finish)
   - Workout Summary ("Great Work! 🔥", stat summary, intensity curve, Save)
   - Workout History log
9. **AI Coach**: Conversational chat interface with quick suggestion chips and smart context-aware telemetry analysis.
10. **Profile & Settings**: Goal stepper adjustment modal, notification toggles, dark/light theme switch, demo mode toggle.

---

## 🚀 Quick Start

### 1. Frontend (React Native / Expo)
```bash
cd myfit/frontend
npm install --legacy-peer-deps
npm start
# Press 'w' for web preview, 'a' for Android emulator, or 'i' for iOS simulator
```

### 2. Backend (FastAPI + SQLAlchemy)
```bash
cd myfit/backend
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
# Interactive Swagger UI available at http://localhost:8000/docs
```

### 3. Running Automated Tests
```bash
# Frontend BLE parser tests:
cd myfit/frontend
npm test

# Backend endpoints & health calculation tests:
cd myfit/backend
python -m pytest -v
```
