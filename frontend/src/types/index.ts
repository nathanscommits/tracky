// Backend types (matching the backend schema)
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
  category: TaskCategory;
  timeframe: TaskTimeframe;
  isRepeatable: boolean;
  completedCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface TaskLibrary {
  id: string;
  title: string;
  description: string | null;
  category: TaskCategory;
  timeframe: TaskTimeframe;
  createdAt: string;
}

export type TaskCategory = 
  | 'HYGIENE'
  | 'DIET_FITNESS'
  | 'SOCIAL'
  | 'CLEANING'
  | 'HOBBY_CAREER';

export type TaskTimeframe = 
  | 'DAILY'
  | 'WEEKLY'
  | 'MONTHLY'
  | 'YEARLY'
  | 'ONE_TIME';

export type TrackyStage = 'EGG' | 'BABY' | 'ADULT';
export type EvolutionPath = 'ATHLETIC' | 'SCHOLAR' | 'SOCIAL_BUTTERFLY' | 'BALANCED';
export type TrackyEmotion = 'idle' | 'happy' | 'sad' | 'sleeping';

// API Response types
export interface ApiResponse<T> {
  message: string;
  [key: string]: any;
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

// Form types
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
  category: TaskCategory;
  timeframe: TaskTimeframe;
  isRepeatable?: boolean;
}

// Constants
export const TASK_CATEGORY_COLORS = {
  HYGIENE: '#3b82f6',
  DIET_FITNESS: '#10b981',
  SOCIAL: '#f59e0b',
  CLEANING: '#8b5cf6',
  HOBBY_CAREER: '#ef4444',
} as const;

export const TASK_CATEGORY_LABELS = {
  HYGIENE: 'Hygiene',
  DIET_FITNESS: 'Diet & Fitness',
  SOCIAL: 'Social',
  CLEANING: 'Cleaning',
  HOBBY_CAREER: 'Hobby & Career',
} as const;

export const TASK_TIMEFRAME_LABELS = {
  DAILY: 'Daily',
  WEEKLY: 'Weekly',
  MONTHLY: 'Monthly',
  YEARLY: 'Yearly',
  ONE_TIME: 'One Time',
} as const;

export const EVOLUTION_PATH_LABELS = {
  ATHLETIC: 'Athletic',
  SCHOLAR: 'Scholar',
  SOCIAL_BUTTERFLY: 'Social Butterfly',
  BALANCED: 'Balanced',
} as const;

