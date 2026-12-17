import { create } from 'zustand';
import { AIInsightItem } from '../types/health';
import { useHealthStore } from './healthStore';

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
  isTyping?: boolean;
}

interface AIState {
  messages: ChatMessage[];
  quickPrompts: string[];
  insights: AIInsightItem[];
  isThinking: boolean;

  // Actions
  sendMessage: (text: string) => Promise<void>;
  addInsight: (insight: AIInsightItem) => void;
  clearHistory: () => void;
}

export const useAIStore = create<AIState>((set, get) => ({
  messages: [
    {
      id: 'm-1',
      sender: 'ai',
      text: "Hello Imran! I'm your MYFIT AI Coach. Your readiness today is 87 ('Excellent'). How can I help you optimize your training and recovery?",
      timestamp: new Date().toISOString(),
    },
  ],

  quickPrompts: [
    'Analyze my day',
    'How was my sleep?',
    "Create today's workout",
    'How can I improve?',
    'Analyze my week',
  ],

  insights: [
    {
      id: 'ins-1',
      title: 'MYFIT INSIGHT',
      content: 'Your activity is 18% higher than your weekly average.',
      category: 'activity',
      timestamp: 'Today, 9:30 AM',
    },
    {
      id: 'ins-2',
      title: 'INACTIVITY ALERT',
      content: 'You have been inactive for 2 hours. Consider taking a short walk.',
      category: 'recovery',
      timestamp: 'Today, 2:15 PM',
    },
    {
      id: 'ins-3',
      title: 'SLEEP QUALITY',
      content: 'You logged 2h 10m of deep sleep, putting you in the top 10% of recovery consistency.',
      category: 'sleep',
      timestamp: 'Today, 7:15 AM',
    },
  ],

  isThinking: false,

  sendMessage: async (text: string) => {
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text,
      timestamp: new Date().toISOString(),
    };

    set((state) => ({
      messages: [...state.messages, userMsg],
      isThinking: true,
    }));

    // Generate intelligent context-aware response based on live telemetry
    await new Promise((r) => setTimeout(r, 900));

    const health = useHealthStore.getState();
    const query = text.toLowerCase();
    let reply = '';

    if (query.includes('day') || query.includes('activity') || query.includes('analyze')) {
      reply = `You completed ${health.steps.toLocaleString()} steps and 42 active minutes today. You're close to your step goal (${health.stepGoal.toLocaleString()}). A short 15-minute walk could easily help you reach it!`;
    } else if (query.includes('sleep')) {
      reply = `You had 7h 32m of sleep last night with a Sleep Score of 84. You achieved 2h 10m of restorative deep sleep. Your sleep consistency is high (88%).`;
    } else if (query.includes('workout') || query.includes('create') || query.includes('train')) {
      reply = `With your current heart rate at ${health.heartRate} BPM and fitness score at ${health.fitnessScore.score}, I recommend a 30-minute moderate HIIT or tempo run targeting 135–150 BPM. Remember to stay hydrated!`;
    } else if (query.includes('improve')) {
      reply = `To elevate your wellness score from ${health.fitnessScore.score} to 95+: 1) Hit your remaining steps before dinner, 2) Wind down 30 minutes before bedtime, and 3) Keep resting HR under 70 BPM.`;
    } else if (query.includes('week')) {
      reply = `You're on a 6-day streak! Your weekly average is 9,076 steps per day. Your cardiovascular stamina shows a steady 2% upward trend compared to last week.`;
    } else {
      reply = `I'm tracking your screenless band in real time. You have burned ${health.calories.toLocaleString()} kcal across ${health.distance} km today. Let me know if you want a custom workout routine or recovery tips!`;
    }

    const aiMsg: ChatMessage = {
      id: `ai-${Date.now()}`,
      sender: 'ai',
      text: reply,
      timestamp: new Date().toISOString(),
    };

    set((state) => ({
      messages: [...state.messages, aiMsg],
      isThinking: false,
    }));
  },

  addInsight: (insight) =>
    set((state) => ({
      insights: [insight, ...state.insights],
    })),

  clearHistory: () =>
    set({
      messages: [],
    }),
}));
