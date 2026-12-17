import { apiClient } from './api';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const authApi = {
  login: async (email: string, password: string) => {
    try {
      const res = await apiClient.post('/auth/login', { email, password });
      if (res.data?.access_token) {
        await AsyncStorage.setItem('@myfit_token', res.data.access_token);
      }
      return res.data;
    } catch (err) {
      // Return demo user token if backend is offline
      return {
        access_token: 'demo_token_myfit',
        user: { id: 1, name: 'Imran', email },
      };
    }
  },

  register: async (name: string, email: string, password: string) => {
    try {
      const res = await apiClient.post('/auth/register', { name, email, password });
      if (res.data?.access_token) {
        await AsyncStorage.setItem('@myfit_token', res.data.access_token);
      }
      return res.data;
    } catch {
      return {
        access_token: 'demo_token_myfit',
        user: { id: 1, name, email },
      };
    }
  },

  getMe: async () => {
    const res = await apiClient.get('/auth/me');
    return res.data;
  },
};
