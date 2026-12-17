export interface HealthMetrics {
  heartRate: number;      // BPM
  spo2: number;           // %
  steps: number;          // count
  calories: number;       // kcal
  distance: number;       // km
  temperature: number;    // °C
  battery: number;        // %
  lastUpdated: string;    // ISO timestamp
}

export interface FitnessScoreData {
  score: number;          // 0 - 100
  label: 'Fair' | 'Good' | 'Great' | 'Excellent';
  breakdown: {
    activity: number;
    sleep: number;
    workout: number;
    consistency: number;
  };
}

export interface HourlyTrendPoint {
  time: string;
  value: number;
}

export interface SleepStages {
  totalMinutes: number;
  deepMinutes: number;
  lightMinutes: number;
  awakeMinutes: number;
  bedtime: string;
  wakeTime: string;
  score: number;
  consistency: number;
}

export interface AIInsightItem {
  id: string;
  title: string;
  content: string;
  category: 'activity' | 'sleep' | 'workout' | 'recovery';
  timestamp: string;
}
