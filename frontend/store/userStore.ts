import { create } from 'zustand';
import { UserProfile, UserGoals, NotificationSettings } from '../types/user';

interface UserState {
  profile: UserProfile;
  goals: UserGoals;
  notifications: NotificationSettings;
  themeMode: 'dark' | 'light';
  isAuthenticated: boolean;
  isOnboarded: boolean;

  // Actions
  setThemeMode: (mode: 'dark' | 'light') => void;
  updateGoals: (goals: Partial<UserGoals>) => void;
  updateNotifications: (key: keyof NotificationSettings, value: boolean) => void;
  login: (name: string, email: string) => void;
  logout: () => void;
  completeOnboarding: () => void;
}

export const useUserStore = create<UserState>((set) => ({
  profile: {
    id: 'usr-1',
    name: 'Imran',
    email: 'imran@example.com',
  },

  goals: {
    steps: 10000,
    calories: 2200,
    workoutMinutes: 45,
    sleepHours: 8,
    distanceKm: 8,
  },

  notifications: {
    stepGoal: true,
    workoutReminders: true,
    inactivityReminders: true,
    bandDisconnected: true,
    lowBattery: true,
    sleepReminder: true,
  },

  themeMode: 'dark',
  isAuthenticated: true,
  isOnboarded: true,

  setThemeMode: (themeMode) => set({ themeMode }),

  updateGoals: (newGoals) =>
    set((state) => ({
      goals: { ...state.goals, ...newGoals },
    })),

  updateNotifications: (key, value) =>
    set((state) => ({
      notifications: { ...state.notifications, [key]: value },
    })),

  login: (name, email) =>
    set({
      isAuthenticated: true,
      profile: { id: 'usr-1', name, email },
    }),

  logout: () =>
    set({
      isAuthenticated: false,
    }),

  completeOnboarding: () => set({ isOnboarded: true }),
}));
