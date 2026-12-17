import { apiClient } from './api';

export const aiApi = {
  chat: async (message: string, history: any[] = []) => {
    try {
      const res = await apiClient.post('/ai/chat', {
        message,
        conversation_history: history,
      });
      return res.data;
    } catch {
      return null;
    }
  },

  getInsights: async () => {
    try {
      const res = await apiClient.post('/ai/analyze', { focus: 'daily' });
      return res.data;
    } catch {
      return [];
    }
  },
};
