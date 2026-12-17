import { apiClient } from './api';
import { CompletedWorkout } from '../../types/workout';

export const workoutApi = {
  saveWorkout: async (w: CompletedWorkout) => {
    try {
      const res = await apiClient.post('/workouts', {
        workout_type: w.type,
        start_time: w.startTime,
        end_time: w.endTime,
        duration_seconds: w.durationSeconds,
        distance_km: w.distanceKm,
        calories: w.calories,
        steps: w.steps,
        avg_heart_rate: w.avgHeartRate,
        max_heart_rate: w.maxHeartRate,
        pace: w.pace,
      });
      return res.data;
    } catch {
      return null;
    }
  },

  getWorkouts: async () => {
    try {
      const res = await apiClient.get('/workouts');
      return res.data;
    } catch {
      return [];
    }
  },
};
