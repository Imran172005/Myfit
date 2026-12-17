import { apiClient } from './api';
import { ParsedBlePacket } from '../ble/BleParser';

export const healthApi = {
  syncTelemetry: async (packet: ParsedBlePacket) => {
    try {
      const res = await apiClient.post('/health', {
        heart_rate: packet.heartRate,
        spo2: packet.spo2,
        steps: packet.steps,
        calories: packet.calories,
        distance: packet.distanceKm,
        battery: packet.battery,
      });
      return res.data;
    } catch {
      return null;
    }
  },

  getTodaySummary: async () => {
    try {
      const res = await apiClient.get('/health/today');
      return res.data;
    } catch {
      return null;
    }
  },

  getHistory: async (metric: string = 'heart_rate', period: string = 'today') => {
    try {
      const res = await apiClient.get(`/health/history?metric=${metric}&period=${period}`);
      return res.data;
    } catch {
      return null;
    }
  },
};
