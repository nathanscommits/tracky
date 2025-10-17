import { PrismaClient } from '@prisma/client';
import { TaskLibraryData, TaskCategory, TaskTimeframe } from '../types';

const prisma = new PrismaClient();

export class TaskLibraryService {
  static async addToLibrary(
    userId: string, 
    title: string, 
    description: string | null, 
    category: keyof typeof TaskCategory, 
    timeframe: keyof typeof TaskTimeframe
  ): Promise<TaskLibraryData> {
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

  static async getTaskLibrary(userId: string): Promise<TaskLibraryData[]> {
    const tasks = await prisma.taskLibrary.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' }
    });

    return tasks.map((task: any) => ({
      id: task.id,
      title: task.title,
      description: task.description,
      category: task.category,
      timeframe: task.timeframe,
      createdAt: task.createdAt,
    }));
  }

  static async getTaskLibraryByCategory(userId: string, category: keyof typeof TaskCategory): Promise<TaskLibraryData[]> {
    const tasks = await prisma.taskLibrary.findMany({
      where: { 
        userId,
        category 
      },
      orderBy: { createdAt: 'desc' }
    });

    return tasks.map((task: any) => ({
      id: task.id,
      title: task.title,
      description: task.description,
      category: task.category,
      timeframe: task.timeframe,
      createdAt: task.createdAt,
    }));
  }

  static async getTaskLibraryByTimeframe(userId: string, timeframe: keyof typeof TaskTimeframe): Promise<TaskLibraryData[]> {
    const tasks = await prisma.taskLibrary.findMany({
      where: { 
        userId,
        timeframe 
      },
      orderBy: { createdAt: 'desc' }
    });

    return tasks.map((task: any) => ({
      id: task.id,
      title: task.title,
      description: task.description,
      category: task.category,
      timeframe: task.timeframe,
      createdAt: task.createdAt,
    }));
  }

  static async createTaskFromLibrary(userId: string, libraryId: string): Promise<void> {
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

  static async deleteFromLibrary(userId: string, libraryId: string): Promise<void> {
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

  static async searchTaskLibrary(userId: string, searchTerm: string): Promise<TaskLibraryData[]> {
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

    return tasks.map((task: any) => ({
      id: task.id,
      title: task.title,
      description: task.description,
      category: task.category,
      timeframe: task.timeframe,
      createdAt: task.createdAt,
    }));
  }
}

