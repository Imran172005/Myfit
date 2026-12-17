import { create } from 'zustand';
import { HealthMetrics, FitnessScoreData, SleepStages } from '../types/health';
import { computeFitnessScore } from '../utils/fitnessScore';
import { BleManager } from '../services/ble/BleManager';
import { ParsedBlePacket } from '../services/ble/BleParser';

interface HealthState {
  // Current Live Telemetry
  heartRate: number;
  spo2: number;
  steps: number;
  calories: number;
  distance: number;
  temperature: number;
  battery: number;
  lastUpdated: string;

  // Stats & Averages
  restingHeartRate: number;
  avgHeartRate: number;
  maxHeartRate: number;
  minHeartRate: number;
  stepGoal: number;

  // Calorie Breakdown
  restingCalories: number;
  activityCalories: number;
  workoutCalories: number;

  // Sleep Data
  sleep: SleepStages;

  // Computed Fitness Score
  fitnessScore: FitnessScoreData;

  // 24h Hourly Historical Data for Graphs
  hourlyHeartRate: { time: string; value: number }[];
  hourlySteps: { time: string; value: number }[];

  // Actions
  updateFromBlePacket: (packet: ParsedBlePacket) => void;
  setStepGoal: (goal: number) => void;
  initTelemetryListener: () => void;
}

export const useHealthStore = create<HealthState>((set, get) => ({
  // Baseline initial state matching specifications
  heartRate: 76,
  spo2: 98,
  steps: 7842,
  calories: 1820,
  distance: 5.6,
  temperature: 36.6,
  battery: 82,
  lastUpdated: new Date().toISOString(),

  restingHeartRate: 68,
  avgHeartRate: 74,
  maxHeartRate: 142,
  minHeartRate: 58,
  stepGoal: 10000,

  restingCalories: 1420,
  activityCalories: 280,
  workoutCalories: 120,

  sleep: {
    totalMinutes: 452, // 7h 32m
    deepMinutes: 130,  // 2h 10m
    lightMinutes: 282, // 4h 42m
    awakeMinutes: 40,  // 40m
    bedtime: '11:20 PM',
    wakeTime: '7:05 AM',
    score: 84,
    consistency: 88,
  },

  fitnessScore: computeFitnessScore(7842, 10000, 452, 32),

  hourlyHeartRate: [
    { time: '00:00', value: 62 },
    { time: '03:00', value: 58 },
    { time: '06:00', value: 65 },
    { time: '09:00', value: 78 },
    { time: '12:00', value: 86 },
    { time: '15:00', value: 82 },
    { time: '18:00', value: 115 },
    { time: '21:00', value: 76 },
  ],

  hourlySteps: [
    { time: '06:00', value: 420 },
    { time: '09:00', value: 1680 },
    { time: '12:00', value: 2400 },
    { time: '15:00', value: 1300 },
    { time: '18:00', value: 1400 },
    { time: '21:00', value: 642 },
  ],

  updateFromBlePacket: (packet: ParsedBlePacket) => {
    const { steps, heartRate, spo2, calories, distanceKm, battery } = packet;
    const currentMaxHr = Math.max(get().maxHeartRate, heartRate);
    const currentMinHr = Math.min(get().minHeartRate, heartRate);

    // Recompute fitness score
    const newFitnessScore = computeFitnessScore(
      steps,
      get().stepGoal,
      get().sleep.totalMinutes,
      32
    );

    set((state) => ({
      heartRate,
      spo2,
      steps,
      calories,
      distance: distanceKm,
      battery,
      maxHeartRate: currentMaxHr,
      minHeartRate: currentMinHr,
      fitnessScore: newFitnessScore,
      lastUpdated: packet.timestamp,
    }));
  },

  setStepGoal: (stepGoal: number) => {
    set({ stepGoal });
    const score = computeFitnessScore(
      get().steps,
      stepGoal,
      get().sleep.totalMinutes,
      32
    );
    set({ fitnessScore: score });
  },

  initTelemetryListener: () => {
    BleManager.getInstance().onTelemetry((packet) => {
      get().updateFromBlePacket(packet);
    });
  },
}));
