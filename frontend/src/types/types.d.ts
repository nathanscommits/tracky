// Type declarations for types.js
export interface User {
  id: string;
  email: string;
}

export interface TrackyStats {
  hygiene: number;
  health: number;
  social: number;
  environment: number;
  entertainment: number;
}

export interface Tracky {
  id: string;
  stage: 'EGG' | 'BABY' | 'ADULT';
  evolutionPath: 'ATHLETIC' | 'SCHOLAR' | 'SOCIAL_BUTTERFLY' | 'BALANCED' | null;
  exp: number;
  stats: TrackyStats;
  tasksCompletedForHatching: number;
}

export interface Task {
  id: string;
  title: string;
  description: string | null;
  category: 'HYGIENE' | 'DIET_FITNESS' | 'SOCIAL' | 'CLEANING' | 'HOBBY_CAREER';
  timeframe: 'DAILY' | 'WEEKLY' | 'MONTHLY' | 'YEARLY' | 'ONE_TIME';
  isRepeatable: boolean;
  completedCount: number;
  isCompletedToday: boolean;
  lastCompletedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface TaskLibrary {
  id: string;
  title: string;
  description: string | null;
  category: 'HYGIENE' | 'DIET_FITNESS' | 'SOCIAL' | 'CLEANING' | 'HOBBY_CAREER';
  timeframe: 'DAILY' | 'WEEKLY' | 'MONTHLY' | 'YEARLY' | 'ONE_TIME';
  createdAt: string;
}

export interface AuthResponse {
  message: string;
  user: User;
  token: string;
  tracky: Tracky;
}

export interface TasksResponse {
  message: string;
  tasks: Task[];
}

export interface TaskResponse {
  message: string;
  task: Task;
}

export interface TrackyResponse {
  message: string;
  tracky: Tracky;
}

export interface TaskLibraryResponse {
  message: string;
  tasks: TaskLibrary[];
}

export interface LoginForm {
  email: string;
  password: string;
}

export interface RegisterForm {
  email: string;
  password: string;
  confirmPassword: string;
}

export interface CreateTaskForm {
  title: string;
  description?: string;
  category: 'HYGIENE' | 'DIET_FITNESS' | 'SOCIAL' | 'CLEANING' | 'HOBBY_CAREER';
  timeframe: 'DAILY' | 'WEEKLY' | 'MONTHLY' | 'YEARLY' | 'ONE_TIME';
  isRepeatable?: boolean;
}

export type TrackyEmotion = 'idle' | 'happy' | 'sad' | 'sleeping';

export const TASK_CATEGORY_COLORS: Record<string, string>;
export const TASK_CATEGORY_LABELS: Record<string, string>;
export const TASK_TIMEFRAME_LABELS: Record<string, string>;
export const EVOLUTION_PATH_LABELS: Record<string, string>;