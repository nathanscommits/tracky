export declare const TrackyStage: {
    readonly EGG: "EGG";
    readonly BABY: "BABY";
    readonly ADULT: "ADULT";
};
export declare const EvolutionPath: {
    readonly ATHLETIC: "ATHLETIC";
    readonly SCHOLAR: "SCHOLAR";
    readonly SOCIAL_BUTTERFLY: "SOCIAL_BUTTERFLY";
    readonly BALANCED: "BALANCED";
};
export declare const TaskCategory: {
    readonly HYGIENE: "HYGIENE";
    readonly DIET_FITNESS: "DIET_FITNESS";
    readonly SOCIAL: "SOCIAL";
    readonly CLEANING: "CLEANING";
    readonly HOBBY_CAREER: "HOBBY_CAREER";
};
export declare const TaskTimeframe: {
    readonly DAILY: "DAILY";
    readonly WEEKLY: "WEEKLY";
    readonly MONTHLY: "MONTHLY";
    readonly YEARLY: "YEARLY";
    readonly ONE_TIME: "ONE_TIME";
};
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
export declare const HATCHING_REQUIREMENT = 10;
export declare const ADULT_EXP_REQUIREMENT = 1000;
export declare const STAT_DECAY_PER_DAY = 5;
export declare const TASK_COMPLETION_BONUS = 15;
export declare const LOW_STAT_THRESHOLD = 30;
export declare const TASK_CATEGORY_COLORS: {
    readonly HYGIENE: "#3b82f6";
    readonly DIET_FITNESS: "#10b981";
    readonly SOCIAL: "#f59e0b";
    readonly CLEANING: "#8b5cf6";
    readonly HOBBY_CAREER: "#ef4444";
};
export declare const EVOLUTION_STAT_MAPPING: {
    readonly ATHLETIC: "DIET_FITNESS";
    readonly SCHOLAR: "HOBBY_CAREER";
    readonly SOCIAL_BUTTERFLY: "SOCIAL";
    readonly BALANCED: null;
};
//# sourceMappingURL=index.d.ts.map