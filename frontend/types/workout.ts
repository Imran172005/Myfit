export type WorkoutType = 
  | 'Running'
  | 'Walking'
  | 'Cycling'
  | 'Gym'
  | 'HIIT'
  | 'Yoga'
  | 'Other';

export interface ActiveWorkoutState {
  isActive: boolean;
  isPaused: boolean;
  type: WorkoutType;
  startTime: number;      // Epoch ms
  elapsedSeconds: number;
  currentHeartRate: number;
  avgHeartRate: number;
  maxHeartRate: number;
  calories: number;
  distanceKm: number;
  steps: number;
  pace: string;           // e.g. "5:20 /km"
}

export interface CompletedWorkout {
  id: string;
  type: WorkoutType;
  startTime: string;
  endTime: string;
  durationSeconds: number;
  distanceKm: number;
  calories: number;
  steps: number;
  avgHeartRate: number;
  maxHeartRate: number;
  pace?: string;
}
