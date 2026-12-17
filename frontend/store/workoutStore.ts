import { create } from 'zustand';
import { WorkoutType, ActiveWorkoutState, CompletedWorkout } from '../types/workout';
import { calculatePace } from '../utils/formatDistance';
import { BleSimulator } from '../services/ble/BleSimulator';

interface WorkoutStoreState {
  activeWorkout: ActiveWorkoutState | null;
  workoutHistory: CompletedWorkout[];

  // Actions
  startWorkout: (type: WorkoutType) => void;
  pauseWorkout: () => void;
  resumeWorkout: () => void;
  tickWorkoutTimer: () => void;
  updateWorkoutTelemetry: (hr: number, stepDelta?: number) => void;
  endWorkout: () => CompletedWorkout | null;
  saveWorkout: (workout: CompletedWorkout) => void;
}

export const useWorkoutStore = create<WorkoutStoreState>((set, get) => ({
  activeWorkout: null,

  workoutHistory: [
    {
      id: 'w-101',
      type: 'Running',
      startTime: new Date(Date.now() - 3 * 3600 * 1000).toISOString(),
      endTime: new Date(Date.now() - 2.5 * 3600 * 1000).toISOString(),
      durationSeconds: 1920, // 32 min
      distanceKm: 3.8,
      calories: 320,
      steps: 4120,
      avgHeartRate: 142,
      maxHeartRate: 165,
      pace: '8:25 /km',
    },
    {
      id: 'w-102',
      type: 'HIIT',
      startTime: new Date(Date.now() - 27 * 3600 * 1000).toISOString(),
      endTime: new Date(Date.now() - 26.5 * 3600 * 1000).toISOString(),
      durationSeconds: 1500, // 25 min
      distanceKm: 0.0,
      calories: 260,
      steps: 1850,
      avgHeartRate: 148,
      maxHeartRate: 172,
    },
    {
      id: 'w-103',
      type: 'Walking',
      startTime: new Date(Date.now() - 51 * 3600 * 1000).toISOString(),
      endTime: new Date(Date.now() - 50.2 * 3600 * 1000).toISOString(),
      durationSeconds: 2700, // 45 min
      distanceKm: 3.2,
      calories: 195,
      steps: 4300,
      avgHeartRate: 108,
      maxHeartRate: 125,
      pace: '14:03 /km',
    },
  ],

  startWorkout: (type: WorkoutType) => {
    BleSimulator.getInstance().setWorkoutMode(true);

    const initial: ActiveWorkoutState = {
      isActive: true,
      isPaused: false,
      type,
      startTime: Date.now(),
      elapsedSeconds: 0,
      currentHeartRate: 128,
      avgHeartRate: 128,
      maxHeartRate: 128,
      calories: 0,
      distanceKm: 0,
      steps: 0,
      pace: '--:-- /km',
    };

    set({ activeWorkout: initial });
  },

  pauseWorkout: () => {
    const current = get().activeWorkout;
    if (current && current.isActive) {
      set({ activeWorkout: { ...current, isPaused: true } });
    }
  },

  resumeWorkout: () => {
    const current = get().activeWorkout;
    if (current && current.isActive) {
      set({ activeWorkout: { ...current, isPaused: false } });
    }
  },

  tickWorkoutTimer: () => {
    const current = get().activeWorkout;
    if (!current || !current.isActive || current.isPaused) return;

    const nextSeconds = current.elapsedSeconds + 1;
    // Simulate gradual calorie & distance progress during workout
    const addedCal = nextSeconds % 6 === 0 ? 1 : 0;
    const addedDist = current.type === 'Running' ? 0.003 : current.type === 'Walking' ? 0.0015 : 0;
    const nextDist = current.distanceKm + addedDist;
    const nextPace = calculatePace(nextSeconds, nextDist);

    set({
      activeWorkout: {
        ...current,
        elapsedSeconds: nextSeconds,
        calories: current.calories + addedCal,
        distanceKm: Math.round(nextDist * 1000) / 1000,
        pace: nextPace,
      },
    });
  },

  updateWorkoutTelemetry: (hr: number, stepDelta: number = 0) => {
    const current = get().activeWorkout;
    if (!current || !current.isActive) return;

    const maxHr = Math.max(current.maxHeartRate, hr);
    const avgHr = Math.round((current.avgHeartRate + hr) / 2);

    set({
      activeWorkout: {
        ...current,
        currentHeartRate: hr,
        avgHeartRate: avgHr,
        maxHeartRate: maxHr,
        steps: current.steps + stepDelta,
      },
    });
  },

  endWorkout: () => {
    const current = get().activeWorkout;
    if (!current) return null;

    BleSimulator.getInstance().setWorkoutMode(false);

    const completed: CompletedWorkout = {
      id: `w-${Date.now()}`,
      type: current.type,
      startTime: new Date(current.startTime).toISOString(),
      endTime: new Date().toISOString(),
      durationSeconds: current.elapsedSeconds,
      distanceKm: current.distanceKm,
      calories: Math.max(current.calories, 1),
      steps: current.steps,
      avgHeartRate: current.avgHeartRate,
      maxHeartRate: current.maxHeartRate,
      pace: current.pace,
    };

    set({ activeWorkout: null });
    return completed;
  },

  saveWorkout: (workout: CompletedWorkout) => {
    set((state) => ({
      workoutHistory: [workout, ...state.workoutHistory],
    }));
  },
}));
