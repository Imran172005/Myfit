import { apiClient } from './api';

export const bandApi = {
  connect: async (deviceId: string, name: string = 'MYFIT BAND') => {
    try {
      const res = await apiClient.post('/band/connect', {
        device_id: deviceId,
        device_name: name,
        battery_percentage: 82,
        firmware_version: 'v1.0.0',
      });
      return res.data;
    } catch {
      return null;
    }
  },

  getStatus: async () => {
    try {
      const res = await apiClient.get('/band');
      return res.data;
    } catch {
      return null;
    }
  },

  disconnect: async (deviceId: string) => {
    try {
      const res = await apiClient.delete(`/band/${deviceId}`);
      return res.data;
    } catch {
      return null;
    }
  },
};
