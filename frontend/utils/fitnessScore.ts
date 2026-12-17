import { FitnessScoreData } from '../types/health';

export function computeFitnessScore(
  steps: number,
  goalSteps: number = 10000,
  sleepMinutes: number = 452,
  workoutMinutes: number = 32
): FitnessScoreData {
  // Activity component (0-100)
  const stepRatio = Math.min(steps / Math.max(goalSteps, 1), 1.2);
  let activity = Math.round(stepRatio * 90);
  if (steps >= 7500) activity = Math.max(activity, 90);
  activity = Math.min(100, Math.max(30, activity));

  // Sleep component (0-100) based on ~8 hours (480 mins)
  const sleepRatio = Math.min(sleepMinutes / 480, 1.15);
  let sleep = Math.round(sleepRatio * 82);
  if (sleepMinutes >= 420) sleep = Math.max(sleep, 82);
  sleep = Math.min(100, Math.max(30, sleep));

  // Workout component (0-100)
  const workout = workoutMinutes >= 30 ? 88 : 72;

  // Consistency component (0-100)
  const consistency = 89;

  const weightedScore = Math.round(
    activity * 0.35 + sleep * 0.30 + workout * 0.20 + consistency * 0.15
  );
  const score = Math.max(10, Math.min(weightedScore, 99));

  let label: FitnessScoreData['label'] = 'Good';
  if (score >= 85) label = 'Excellent';
  else if (score >= 75) label = 'Great';
  else if (score < 60) label = 'Fair';

  return {
    score,
    label,
    breakdown: {
      activity,
      sleep,
      workout,
      consistency,
    },
  };
}
