"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TrackyService = void 0;
const client_1 = require("@prisma/client");
const types_1 = require("../types");
const types_2 = require("../types");
const prisma = new client_1.PrismaClient();
class TrackyService {
    static async getTracky(userId) {
        const tracky = await prisma.tracky.findUnique({
            where: { userId }
        });
        if (!tracky) {
            throw new Error('Tracky not found for user');
        }
        return {
            id: tracky.id,
            stage: tracky.stage,
            evolutionPath: tracky.evolutionPath,
            exp: tracky.exp,
            stats: {
                hygiene: tracky.hygiene,
                health: tracky.health,
                social: tracky.social,
                environment: tracky.environment,
                entertainment: tracky.entertainment,
            },
            tasksCompletedForHatching: tracky.tasksCompletedForHatching,
        };
    }
    static async updateStatsFromTask(userId, taskCategory) {
        const tracky = await prisma.tracky.findUnique({
            where: { userId }
        });
        if (!tracky) {
            throw new Error('Tracky not found for user');
        }
        // Calculate stat increase based on task category
        const statUpdates = {};
        // Map task categories to Tracky stats
        switch (taskCategory) {
            case types_1.TaskCategory.HYGIENE:
                statUpdates.hygiene = Math.min(100, tracky.hygiene + types_2.TASK_COMPLETION_BONUS);
                break;
            case types_1.TaskCategory.DIET_FITNESS:
                statUpdates.health = Math.min(100, tracky.health + types_2.TASK_COMPLETION_BONUS);
                break;
            case types_1.TaskCategory.SOCIAL:
                statUpdates.social = Math.min(100, tracky.social + types_2.TASK_COMPLETION_BONUS);
                break;
            case types_1.TaskCategory.CLEANING:
                statUpdates.environment = Math.min(100, tracky.environment + types_2.TASK_COMPLETION_BONUS);
                break;
            case types_1.TaskCategory.HOBBY_CAREER:
                statUpdates.entertainment = Math.min(100, tracky.entertainment + types_2.TASK_COMPLETION_BONUS);
                break;
        }
        // Add EXP
        const expIncrease = 50; // Base EXP per task
        const newExp = tracky.exp + expIncrease;
        // Check for evolution
        const evolutionUpdates = await this.checkEvolution(tracky, newExp, statUpdates);
        // Update Tracky
        const updatedTracky = await prisma.tracky.update({
            where: { userId },
            data: {
                ...statUpdates,
                exp: newExp,
                ...evolutionUpdates,
            }
        });
        return {
            id: updatedTracky.id,
            stage: updatedTracky.stage,
            evolutionPath: updatedTracky.evolutionPath,
            exp: updatedTracky.exp,
            stats: {
                hygiene: updatedTracky.hygiene,
                health: updatedTracky.health,
                social: updatedTracky.social,
                environment: updatedTracky.environment,
                entertainment: updatedTracky.entertainment,
            },
            tasksCompletedForHatching: updatedTracky.tasksCompletedForHatching,
        };
    }
    static async checkEvolution(currentTracky, newExp, statUpdates) {
        const updates = {};
        // Check for egg hatching
        if (currentTracky.stage === types_1.TrackyStage.EGG) {
            const newTasksCompleted = currentTracky.tasksCompletedForHatching + 1;
            if (newTasksCompleted >= types_2.HATCHING_REQUIREMENT) {
                updates.stage = types_1.TrackyStage.BABY;
                updates.tasksCompletedForHatching = newTasksCompleted;
            }
            else {
                updates.tasksCompletedForHatching = newTasksCompleted;
            }
        }
        // Check for baby to adult evolution
        if (currentTracky.stage === types_1.TrackyStage.BABY && newExp >= types_2.ADULT_EXP_REQUIREMENT) {
            updates.stage = types_1.TrackyStage.ADULT;
            // Determine evolution path based on dominant stat
            const allStats = {
                hygiene: statUpdates.hygiene ?? currentTracky.hygiene,
                health: statUpdates.health ?? currentTracky.health,
                social: statUpdates.social ?? currentTracky.social,
                environment: statUpdates.environment ?? currentTracky.environment,
                entertainment: statUpdates.entertainment ?? currentTracky.entertainment,
            };
            const evolutionPath = this.determineEvolutionPath(allStats);
            updates.evolutionPath = evolutionPath;
        }
        return updates;
    }
    static determineEvolutionPath(stats) {
        const statValues = [
            { category: types_1.TaskCategory.DIET_FITNESS, value: stats.health },
            { category: types_1.TaskCategory.HOBBY_CAREER, value: stats.entertainment },
            { category: types_1.TaskCategory.SOCIAL, value: stats.social },
        ];
        // Sort by value to find dominant category
        statValues.sort((a, b) => b.value - a.value);
        // Check if there's a clear dominant stat (at least 20 points higher than others)
        const [highest, second] = statValues;
        if (highest.value - second.value >= 20) {
            // Map category to evolution path
            switch (highest.category) {
                case types_1.TaskCategory.DIET_FITNESS:
                    return types_1.EvolutionPath.ATHLETIC;
                case types_1.TaskCategory.HOBBY_CAREER:
                    return types_1.EvolutionPath.SCHOLAR;
                case types_1.TaskCategory.SOCIAL:
                    return types_1.EvolutionPath.SOCIAL_BUTTERFLY;
            }
        }
        // Default to balanced if no clear dominant stat
        return types_1.EvolutionPath.BALANCED;
    }
    static async decayStats() {
        // This would typically be called by a cron job daily
        const trackies = await prisma.tracky.findMany({
            where: {
                stage: {
                    in: [types_1.TrackyStage.BABY, types_1.TrackyStage.ADULT]
                }
            }
        });
        for (const tracky of trackies) {
            const decayedStats = {
                hygiene: Math.max(0, tracky.hygiene - types_2.STAT_DECAY_PER_DAY),
                health: Math.max(0, tracky.health - types_2.STAT_DECAY_PER_DAY),
                social: Math.max(0, tracky.social - types_2.STAT_DECAY_PER_DAY),
                environment: Math.max(0, tracky.environment - types_2.STAT_DECAY_PER_DAY),
                entertainment: Math.max(0, tracky.entertainment - types_2.STAT_DECAY_PER_DAY),
            };
            await prisma.tracky.update({
                where: { id: tracky.id },
                data: decayedStats
            });
        }
    }
    static async getTrackyMood(userId) {
        const tracky = await this.getTracky(userId);
        const stats = tracky.stats;
        const averageStat = (stats.hygiene + stats.health + stats.social + stats.environment + stats.entertainment) / 5;
        if (averageStat >= 70)
            return 'happy';
        if (averageStat >= 40)
            return 'neutral';
        return 'sad';
    }
    static async getTrackyEmotion(userId) {
        const mood = await this.getTrackyMood(userId);
        // Simple logic for now - can be enhanced with time-based sleeping, etc.
        const hour = new Date().getHours();
        if (hour >= 22 || hour <= 6) {
            return 'sleeping';
        }
        return mood === 'happy' ? 'happy' : mood === 'sad' ? 'sad' : 'idle';
    }
}
exports.TrackyService = TrackyService;
//# sourceMappingURL=tracky.service.js.map