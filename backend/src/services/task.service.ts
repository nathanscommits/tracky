import { PrismaClient } from '@prisma/client';
import { TaskCategory, TaskTimeframe } from '../types';
import { CreateTaskRequest, UpdateTaskRequest, TaskData } from '../types';

const prisma = new PrismaClient();

export class TaskService {
  static async createTask(userId: string, taskData: CreateTaskRequest): Promise<TaskData> {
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

  static async getTasks(
    userId: string, 
    filters?: { 
      category?: keyof typeof TaskCategory; 
      timeframe?: keyof typeof TaskTimeframe; 
      completed?: boolean;
    }
  ): Promise<TaskData[]> {
    const where: any = { userId };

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

    return tasks.map((task: any) => {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const tomorrow = new Date(today);
      tomorrow.setDate(tomorrow.getDate() + 1);

      const isCompletedToday = task.completedTasks.some((completion: any) => {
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

  static async getTask(userId: string, taskId: string): Promise<TaskData> {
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

    const isCompletedToday = task.completedTasks.some((completion: any) => {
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

  static async updateTask(userId: string, taskId: string, updates: UpdateTaskRequest): Promise<TaskData> {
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

    const isCompletedToday = updatedTask.completedTasks.some((completion: any) => {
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

  static async deleteTask(userId: string, taskId: string): Promise<void> {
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

  static async completeTask(userId: string, taskId: string): Promise<{ task: TaskData }> {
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

    const isCompletedToday = updatedTask.completedTasks.some((completion: any) => {
      const completedDate = new Date(completion.completedAt);
      return completedDate >= today && completedDate < tomorrow;
    });

    const lastCompletedAt = updatedTask.completedTasks.length > 0 
      ? updatedTask.completedTasks[0].completedAt 
      : null;

    const taskData: TaskData = {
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

  static async getTasksByTimeframe(userId: string, timeframe: keyof typeof TaskTimeframe): Promise<TaskData[]> {
    return this.getTasks(userId, { timeframe });
  }

  static async getTasksByCategory(userId: string, category: keyof typeof TaskCategory): Promise<TaskData[]> {
    return this.getTasks(userId, { category });
  }

  static async getTodayTasks(userId: string): Promise<TaskData[]> {
    // For daily tasks, we want to show all daily tasks regardless of completion
    // The frontend can handle showing completion status
    return this.getTasks(userId, { timeframe: TaskTimeframe.DAILY });
  }

  static async getWeeklyTasks(userId: string): Promise<TaskData[]> {
    return this.getTasks(userId, { timeframe: TaskTimeframe.WEEKLY });
  }

  static async getMonthlyTasks(userId: string): Promise<TaskData[]> {
    return this.getTasks(userId, { timeframe: TaskTimeframe.MONTHLY });
  }

  static async getYearlyTasks(userId: string): Promise<TaskData[]> {
    return this.getTasks(userId, { timeframe: TaskTimeframe.YEARLY });
  }

  static async getOneTimeTasks(userId: string): Promise<TaskData[]> {
    return this.getTasks(userId, { timeframe: TaskTimeframe.ONE_TIME });
  }
}

