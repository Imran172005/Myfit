import { apiClient } from './api';

export const sleepApi = {
  getTodaySleep: async () => {
    try {
      const res = await apiClient.get('/sleep/today');
      return res.data;
    } catch {
      return null;
    }
  },

  getSleepHistory: async () => {
    try {
      const res = await apiClient.get('/sleep/history');
      return res.data;
    } catch {
      return [];
    }
  },
};
