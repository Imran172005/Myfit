export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  token?: string;
}

export interface UserGoals {
  steps: number;          // e.g. 10000
  calories: number;       // e.g. 2200
  workoutMinutes: number; // e.g. 45
  sleepHours: number;     // e.g. 8
  distanceKm: number;     // e.g. 8
}

export interface NotificationSettings {
  stepGoal: boolean;
  workoutReminders: boolean;
  inactivityReminders: boolean;
  bandDisconnected: boolean;
  lowBattery: boolean;
  sleepReminder: boolean;
}
