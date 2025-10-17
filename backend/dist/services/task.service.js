"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TaskService = void 0;
const client_1 = require("@prisma/client");
const types_1 = require("../types");
const prisma = new client_1.PrismaClient();
class TaskService {
    static async createTask(userId, taskData) {
        const task = await prisma.task.create({
            data: {
                userId,
                ...taskData,
            }
        });
        return {
            id: task.id,
            title: task.title,
            description: task.description,
            category: task.category,
            timeframe: task.timeframe,
            isRepeatable: task.isRepeatable,
            completedCount: task.completedCount,
            isCompletedToday: false,
            lastCompletedAt: null,
            createdAt: task.createdAt,
            updatedAt: task.updatedAt,
        };
    }
    static async getTasks(userId, filters) {
        const where = { userId };
        if (filters?.category) {
            where.category = filters.category;
        }
        if (filters?.timeframe) {
            where.timeframe = filters.timeframe;
        }
        // For completed filter, we need to check if the task was completed today
        // This is a simplified approach - in a real app, you might want more sophisticated logic
        if (filters?.completed !== undefined) {
            // This would need more complex logic to check completion status
            // For now, we'll skip this filter
        }
        const tasks = await prisma.task.findMany({
            where,
            orderBy: { createdAt: 'desc' },
            include: {
                completedTasks: {
                    orderBy: { completedAt: 'desc' },
                    take: 1
                }
            }
        });
        return tasks.map((task) => {
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            const tomorrow = new Date(today);
            tomorrow.setDate(tomorrow.getDate() + 1);
            const isCompletedToday = task.completedTasks.some((completion) => {
                const completedDate = new Date(completion.completedAt);
                return completedDate >= today && completedDate < tomorrow;
            });
            const lastCompletedAt = task.completedTasks.length > 0
                ? task.completedTasks[0].completedAt
                : null;
            return {
                id: task.id,
                title: task.title,
                description: task.description,
                category: task.category,
                timeframe: task.timeframe,
                isRepeatable: task.isRepeatable,
                completedCount: task.completedCount,
                isCompletedToday,
                lastCompletedAt,
                createdAt: task.createdAt,
                updatedAt: task.updatedAt,
            };
        });
    }
    static async getTask(userId, taskId) {
        const task = await prisma.task.findFirst({
            where: {
                id: taskId,
                userId
            },
            include: {
                completedTasks: {
                    orderBy: { completedAt: 'desc' },
                    take: 1
                }
            }
        });
        if (!task) {
            throw new Error('Task not found');
        }
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);
        const isCompletedToday = task.completedTasks.some((completion) => {
            const completedDate = new Date(completion.completedAt);
            return completedDate >= today && completedDate < tomorrow;
        });
        const lastCompletedAt = task.completedTasks.length > 0
            ? task.completedTasks[0].completedAt
            : null;
        return {
            id: task.id,
            title: task.title,
            description: task.description,
            category: task.category,
            timeframe: task.timeframe,
            isRepeatable: task.isRepeatable,
            completedCount: task.completedCount,
            isCompletedToday,
            lastCompletedAt,
            createdAt: task.createdAt,
            updatedAt: task.updatedAt,
        };
    }
    static async updateTask(userId, taskId, updates) {
        // Verify task belongs to user
        const existingTask = await prisma.task.findFirst({
            where: {
                id: taskId,
                userId
            }
        });
        if (!existingTask) {
            throw new Error('Task not found');
        }
        const updatedTask = await prisma.task.update({
            where: { id: taskId },
            data: updates,
            include: {
                completedTasks: {
                    orderBy: { completedAt: 'desc' },
                    take: 1
                }
            }
        });
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);
        const isCompletedToday = updatedTask.completedTasks.some((completion) => {
            const completedDate = new Date(completion.completedAt);
            return completedDate >= today && completedDate < tomorrow;
        });
        const lastCompletedAt = updatedTask.completedTasks.length > 0
            ? updatedTask.completedTasks[0].completedAt
            : null;
        return {
            id: updatedTask.id,
            title: updatedTask.title,
            description: updatedTask.description,
            category: updatedTask.category,
            timeframe: updatedTask.timeframe,
            isRepeatable: updatedTask.isRepeatable,
            completedCount: updatedTask.completedCount,
            isCompletedToday,
            lastCompletedAt,
            createdAt: updatedTask.createdAt,
            updatedAt: updatedTask.updatedAt,
        };
    }
    static async deleteTask(userId, taskId) {
        // Verify task belongs to user
        const task = await prisma.task.findFirst({
            where: {
                id: taskId,
                userId
            }
        });
        if (!task) {
            throw new Error('Task not found');
        }
        await prisma.task.delete({
            where: { id: taskId }
        });
    }
    static async completeTask(userId, taskId) {
        // Get the task
        const task = await prisma.task.findFirst({
            where: {
                id: taskId,
                userId
            }
        });
        if (!task) {
            throw new Error('Task not found');
        }
        // Record the completion
        await prisma.completedTask.create({
            data: {
                userId,
                taskId,
            }
        });
        // Update task completion count
        const updatedTask = await prisma.task.update({
            where: { id: taskId },
            data: {
                completedCount: task.completedCount + 1
            },
            include: {
                completedTasks: {
                    orderBy: { completedAt: 'desc' },
                    take: 1
                }
            }
        });
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);
        const isCompletedToday = updatedTask.completedTasks.some((completion) => {
            const completedDate = new Date(completion.completedAt);
            return completedDate >= today && completedDate < tomorrow;
        });
        const lastCompletedAt = updatedTask.completedTasks.length > 0
            ? updatedTask.completedTasks[0].completedAt
            : null;
        const taskData = {
            id: updatedTask.id,
            title: updatedTask.title,
            description: updatedTask.description,
            category: updatedTask.category,
            timeframe: updatedTask.timeframe,
            isRepeatable: updatedTask.isRepeatable,
            completedCount: updatedTask.completedCount,
            isCompletedToday,
            lastCompletedAt,
            createdAt: updatedTask.createdAt,
            updatedAt: updatedTask.updatedAt,
        };
        return {
            task: taskData
        };
    }
    static async getTasksByTimeframe(userId, timeframe) {
        return this.getTasks(userId, { timeframe });
    }
    static async getTasksByCategory(userId, category) {
        return this.getTasks(userId, { category });
    }
    static async getTodayTasks(userId) {
        // For daily tasks, we want to show all daily tasks regardless of completion
        // The frontend can handle showing completion status
        return this.getTasks(userId, { timeframe: types_1.TaskTimeframe.DAILY });
    }
    static async getWeeklyTasks(userId) {
        return this.getTasks(userId, { timeframe: types_1.TaskTimeframe.WEEKLY });
    }
    static async getMonthlyTasks(userId) {
        return this.getTasks(userId, { timeframe: types_1.TaskTimeframe.MONTHLY });
    }
    static async getYearlyTasks(userId) {
        return this.getTasks(userId, { timeframe: types_1.TaskTimeframe.YEARLY });
    }
    static async getOneTimeTasks(userId) {
        return this.getTasks(userId, { timeframe: types_1.TaskTimeframe.ONE_TIME });
    }
}
exports.TaskService = TaskService;
//# sourceMappingURL=task.service.js.map