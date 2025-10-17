"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TaskLibraryService = void 0;
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
class TaskLibraryService {
    static async addToLibrary(userId, title, description, category, timeframe) {
        const taskLibrary = await prisma.taskLibrary.create({
            data: {
                userId,
                title,
                description,
                category,
                timeframe,
            }
        });
        return {
            id: taskLibrary.id,
            title: taskLibrary.title,
            description: taskLibrary.description,
            category: taskLibrary.category,
            timeframe: taskLibrary.timeframe,
            createdAt: taskLibrary.createdAt,
        };
    }
    static async getTaskLibrary(userId) {
        const tasks = await prisma.taskLibrary.findMany({
            where: { userId },
            orderBy: { createdAt: 'desc' }
        });
        return tasks.map((task) => ({
            id: task.id,
            title: task.title,
            description: task.description,
            category: task.category,
            timeframe: task.timeframe,
            createdAt: task.createdAt,
        }));
    }
    static async getTaskLibraryByCategory(userId, category) {
        const tasks = await prisma.taskLibrary.findMany({
            where: {
                userId,
                category
            },
            orderBy: { createdAt: 'desc' }
        });
        return tasks.map((task) => ({
            id: task.id,
            title: task.title,
            description: task.description,
            category: task.category,
            timeframe: task.timeframe,
            createdAt: task.createdAt,
        }));
    }
    static async getTaskLibraryByTimeframe(userId, timeframe) {
        const tasks = await prisma.taskLibrary.findMany({
            where: {
                userId,
                timeframe
            },
            orderBy: { createdAt: 'desc' }
        });
        return tasks.map((task) => ({
            id: task.id,
            title: task.title,
            description: task.description,
            category: task.category,
            timeframe: task.timeframe,
            createdAt: task.createdAt,
        }));
    }
    static async createTaskFromLibrary(userId, libraryId) {
        // Get the library item
        const libraryItem = await prisma.taskLibrary.findFirst({
            where: {
                id: libraryId,
                userId
            }
        });
        if (!libraryItem) {
            throw new Error('Library item not found');
        }
        // Create a new task from the library item
        await prisma.task.create({
            data: {
                userId,
                title: libraryItem.title,
                description: libraryItem.description,
                category: libraryItem.category,
                timeframe: libraryItem.timeframe,
                isRepeatable: true, // Tasks from library are typically repeatable
                completedCount: 0,
            }
        });
    }
    static async deleteFromLibrary(userId, libraryId) {
        // Verify the library item belongs to the user
        const libraryItem = await prisma.taskLibrary.findFirst({
            where: {
                id: libraryId,
                userId
            }
        });
        if (!libraryItem) {
            throw new Error('Library item not found');
        }
        await prisma.taskLibrary.delete({
            where: { id: libraryId }
        });
    }
    static async searchTaskLibrary(userId, searchTerm) {
        const tasks = await prisma.taskLibrary.findMany({
            where: {
                userId,
                OR: [
                    {
                        title: {
                            contains: searchTerm,
                            mode: 'insensitive'
                        }
                    },
                    {
                        description: {
                            contains: searchTerm,
                            mode: 'insensitive'
                        }
                    }
                ]
            },
            orderBy: { createdAt: 'desc' }
        });
        return tasks.map((task) => ({
            id: task.id,
            title: task.title,
            description: task.description,
            category: task.category,
            timeframe: task.timeframe,
            createdAt: task.createdAt,
        }));
    }
}
exports.TaskLibraryService = TaskLibraryService;
//# sourceMappingURL=taskLibrary.service.js.map