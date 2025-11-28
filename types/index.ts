/**
 * TypeScript type definitions for WakeForge
 */

export enum TaskType {
  MATH = 'math',
  PUZZLE = 'puzzle',
  SHAKE = 'shake',
}

export enum TaskDifficulty {
  EASY = 'easy',
  MEDIUM = 'medium',
  HARD = 'hard',
}

export interface Alarm {
  id: string;
  time: string; // HH:mm format
  repeatPattern: number[]; // Array of weekday numbers (0-6, Sunday = 0)
  taskType: TaskType;
  difficulty: TaskDifficulty;
  sound: string;
  label: string;
  enabled: boolean;
  createdAt: number;
  updatedAt: number;
}

export interface Streak {
  id: string;
  date: string; // YYYY-MM-DD format
  completed: boolean;
  taskType: TaskType;
  alarmId: string;
  completedAt?: number;
}

export interface Analytics {
  id: string;
  date: string; // YYYY-MM-DD format
  wakeTime: number; // timestamp
  alarmTime: number; // timestamp
  completionTime?: number; // milliseconds to complete task
  success: boolean;
  taskType: TaskType;
  alarmId: string;
}

export interface UserPreferences {
  defaultDifficulty: TaskDifficulty;
  defaultSound: string;
  snoozeEnabled: boolean;
  vibrationEnabled: boolean;
  darkMode: boolean;
  language: string;
  premium: boolean;
}

export interface OnboardingData {
  completed: boolean;
  goals: string[];
  permissionsGranted: {
    notifications: boolean;
    sensors: boolean;
    camera: boolean;
  };
}

export type RootStackParamList = {
  '(onboarding)': undefined;
  '(tabs)': undefined;
  'alarm/create': undefined;
  'alarm/[id]/edit': { id: string };
  'alarm/active': { alarmId: string };
  premium: undefined;
};

export type TabParamList = {
  index: undefined;
  analytics: undefined;
  settings: undefined;
};

