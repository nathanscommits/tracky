import { PrismaClient } from '@prisma/client';
import { TaskLibraryData, TaskCategory, TaskTimeframe } from '../types';

const prisma = new PrismaClient();

export class TaskLibraryService {
  private static mapLibraryItem(task: any): TaskLibraryData {
    return {
      id: task.id,
      title: task.title,
      description: task.description,
      category: task.category,
      timeframe: task.timeframe,
      createdAt: task.createdAt,
    };
  }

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

    return this.mapLibraryItem(taskLibrary);
  }

  private static async getLibraryTasksByFilter(
    userId: string,
    filter: Partial<{ category: keyof typeof TaskCategory; timeframe: keyof typeof TaskTimeframe }>
  ): Promise<TaskLibraryData[]> {
    const tasks = await prisma.taskLibrary.findMany({
      where: { userId, ...filter },
      orderBy: { createdAt: 'desc' },
    });
    return tasks.map((task: any) => this.mapLibraryItem(task));
  }

  static async getTaskLibrary(userId: string): Promise<TaskLibraryData[]> {
    return this.getLibraryTasksByFilter(userId, {});
  }

  static async getTaskLibraryByCategory(userId: string, category: keyof typeof TaskCategory): Promise<TaskLibraryData[]> {
    return this.getLibraryTasksByFilter(userId, { category });
  }

  static async getTaskLibraryByTimeframe(userId: string, timeframe: keyof typeof TaskTimeframe): Promise<TaskLibraryData[]> {
    return this.getLibraryTasksByFilter(userId, { timeframe });
  }

  private static async getLibraryItemOrThrow(userId: string, libraryId: string) {
    const item = await prisma.taskLibrary.findFirst({
      where: { id: libraryId, userId },
    });
    if (!item) throw new Error('Library item not found');
    return item;
  }

  static async createTaskFromLibrary(userId: string, libraryId: string): Promise<void> {
    const libraryItem = await this.getLibraryItemOrThrow(userId, libraryId);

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
    await this.getLibraryItemOrThrow(userId, libraryId);
    await prisma.taskLibrary.delete({ where: { id: libraryId } });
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

    return tasks.map((task: any) => this.mapLibraryItem(task));
  }
}

