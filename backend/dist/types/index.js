"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EVOLUTION_STAT_MAPPING = exports.TASK_CATEGORY_COLORS = exports.LOW_STAT_THRESHOLD = exports.TASK_COMPLETION_BONUS = exports.STAT_DECAY_PER_DAY = exports.ADULT_EXP_REQUIREMENT = exports.HATCHING_REQUIREMENT = exports.TaskTimeframe = exports.TaskCategory = exports.EvolutionPath = exports.TrackyStage = void 0;
// Define Prisma enums as const objects
exports.TrackyStage = {
    EGG: 'EGG',
    BABY: 'BABY',
    ADULT: 'ADULT'
};
exports.EvolutionPath = {
    ATHLETIC: 'ATHLETIC',
    SCHOLAR: 'SCHOLAR',
    SOCIAL_BUTTERFLY: 'SOCIAL_BUTTERFLY',
    BALANCED: 'BALANCED'
};
exports.TaskCategory = {
    HYGIENE: 'HYGIENE',
    DIET_FITNESS: 'DIET_FITNESS',
    SOCIAL: 'SOCIAL',
    CLEANING: 'CLEANING',
    HOBBY_CAREER: 'HOBBY_CAREER'
};
exports.TaskTimeframe = {
    DAILY: 'DAILY',
    WEEKLY: 'WEEKLY',
    MONTHLY: 'MONTHLY',
    YEARLY: 'YEARLY',
    ONE_TIME: 'ONE_TIME'
};
// Constants
exports.HATCHING_REQUIREMENT = 10; // tasks needed to hatch egg
exports.ADULT_EXP_REQUIREMENT = 1000; // EXP needed to become adult
exports.STAT_DECAY_PER_DAY = 5; // stats decrease by this amount daily
exports.TASK_COMPLETION_BONUS = 15; // stats increase by this amount per task
exports.LOW_STAT_THRESHOLD = 30; // warning threshold for low stats
exports.TASK_CATEGORY_COLORS = {
    [exports.TaskCategory.HYGIENE]: '#3b82f6', // blue
    [exports.TaskCategory.DIET_FITNESS]: '#10b981', // emerald
    [exports.TaskCategory.SOCIAL]: '#f59e0b', // amber
    [exports.TaskCategory.CLEANING]: '#8b5cf6', // violet
    [exports.TaskCategory.HOBBY_CAREER]: '#ef4444', // red
};
exports.EVOLUTION_STAT_MAPPING = {
    [exports.EvolutionPath.ATHLETIC]: exports.TaskCategory.DIET_FITNESS,
    [exports.EvolutionPath.SCHOLAR]: exports.TaskCategory.HOBBY_CAREER,
    [exports.EvolutionPath.SOCIAL_BUTTERFLY]: exports.TaskCategory.SOCIAL,
    [exports.EvolutionPath.BALANCED]: null, // balanced across all categories
};
//# sourceMappingURL=index.js.map