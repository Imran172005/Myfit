import axios, { AxiosError, InternalAxiosRequestConfig } from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

// In Expo/React Native, localhost maps to 10.0.2.2 on Android emulator or 127.0.0.1 on web/iOS
const DEFAULT_BASE_URL = 'http://127.0.0.1:8000/api';

export const apiClient = axios.create({
  baseURL: DEFAULT_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor: attach bearer token
apiClient.interceptors.request.use(
  async (config: InternalAxiosRequestConfig) => {
    try {
      const token = await AsyncStorage.getItem('@myfit_token');
      if (token && config.headers) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    } catch {
      // Fallback silently if storage unavailable
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor: graceful offline error fallback
apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (!error.response) {
      // Network error / offline
      console.log('API Offline: Data will be safely cached locally');
    }
    return Promise.reject(error);
  }
);
