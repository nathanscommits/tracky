// Define Prisma enums as const objects
export const TrackyStage = {
  EGG: 'EGG',
  BABY: 'BABY',
  ADULT: 'ADULT'
} as const;

export const EvolutionPath = {
  ATHLETIC: 'ATHLETIC',
  SCHOLAR: 'SCHOLAR',
  SOCIAL_BUTTERFLY: 'SOCIAL_BUTTERFLY',
  BALANCED: 'BALANCED'
} as const;

export const TaskCategory = {
  HYGIENE: 'HYGIENE',
  DIET_FITNESS: 'DIET_FITNESS',
  SOCIAL: 'SOCIAL',
  CLEANING: 'CLEANING',
  HOBBY_CAREER: 'HOBBY_CAREER'
} as const;

export const TaskTimeframe = {
  DAILY: 'DAILY',
  WEEKLY: 'WEEKLY',
  MONTHLY: 'MONTHLY',
  YEARLY: 'YEARLY',
  ONE_TIME: 'ONE_TIME'
} as const;

export interface AuthUser {
  id: string;
  email: string;
}

export interface CreateTaskRequest {
  title: string;
  description?: string;
  category: keyof typeof TaskCategory;
  timeframe: keyof typeof TaskTimeframe;
  isRepeatable?: boolean;
}

export interface UpdateTaskRequest {
  title?: string;
  description?: string;
  category?: keyof typeof TaskCategory;
  timeframe?: keyof typeof TaskTimeframe;
  isRepeatable?: boolean;
}

export interface TrackyStats {
  hygiene: number;
  health: number;
  social: number;
  environment: number;
  entertainment: number;
}

export interface TrackyData {
  id: string;
  stage: keyof typeof TrackyStage;
  evolutionPath: keyof typeof EvolutionPath | null;
  exp: number;
  stats: TrackyStats;
  tasksCompletedForHatching: number;
}

export interface TaskData {
  id: string;
  title: string;
  description: string | null;
  category: keyof typeof TaskCategory;
  timeframe: keyof typeof TaskTimeframe;
  isRepeatable: boolean;
  completedCount: number;
  isCompletedToday: boolean;
  lastCompletedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface TaskLibraryData {
  id: string;
  title: string;
  description: string | null;
  category: keyof typeof TaskCategory;
  timeframe: keyof typeof TaskTimeframe;
  createdAt: Date;
}

export interface CompletedTaskData {
  id: string;
  taskId: string;
  completedAt: Date;
}

// Constants
export const HATCHING_REQUIREMENT = 10; // tasks needed to hatch egg
export const ADULT_EXP_REQUIREMENT = 1000; // EXP needed to become adult
export const STAT_DECAY_PER_DAY = 5; // stats decrease by this amount daily
export const TASK_COMPLETION_BONUS = 15; // stats increase by this amount per task
export const LOW_STAT_THRESHOLD = 30; // warning threshold for low stats

export const TASK_CATEGORY_COLORS = {
  [TaskCategory.HYGIENE]: '#3b82f6', // blue
  [TaskCategory.DIET_FITNESS]: '#10b981', // emerald
  [TaskCategory.SOCIAL]: '#f59e0b', // amber
  [TaskCategory.CLEANING]: '#8b5cf6', // violet
  [TaskCategory.HOBBY_CAREER]: '#ef4444', // red
} as const;

export const EVOLUTION_STAT_MAPPING = {
  [EvolutionPath.ATHLETIC]: TaskCategory.DIET_FITNESS,
  [EvolutionPath.SCHOLAR]: TaskCategory.HOBBY_CAREER,
  [EvolutionPath.SOCIAL_BUTTERFLY]: TaskCategory.SOCIAL,
  [EvolutionPath.BALANCED]: null, // balanced across all categories
} as const;

