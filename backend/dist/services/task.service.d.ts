import { TaskCategory, TaskTimeframe } from '../types';
import { CreateTaskRequest, UpdateTaskRequest, TaskData } from '../types';
export declare class TaskService {
    static createTask(userId: string, taskData: CreateTaskRequest): Promise<TaskData>;
    static getTasks(userId: string, filters?: {
        category?: keyof typeof TaskCategory;
        timeframe?: keyof typeof TaskTimeframe;
        completed?: boolean;
    }): Promise<TaskData[]>;
    static getTask(userId: string, taskId: string): Promise<TaskData>;
    static updateTask(userId: string, taskId: string, updates: UpdateTaskRequest): Promise<TaskData>;
    static deleteTask(userId: string, taskId: string): Promise<void>;
    static completeTask(userId: string, taskId: string): Promise<{
        task: TaskData;
    }>;
    static getTasksByTimeframe(userId: string, timeframe: keyof typeof TaskTimeframe): Promise<TaskData[]>;
    static getTasksByCategory(userId: string, category: keyof typeof TaskCategory): Promise<TaskData[]>;
    static getTodayTasks(userId: string): Promise<TaskData[]>;
    static getWeeklyTasks(userId: string): Promise<TaskData[]>;
    static getMonthlyTasks(userId: string): Promise<TaskData[]>;
    static getYearlyTasks(userId: string): Promise<TaskData[]>;
    static getOneTimeTasks(userId: string): Promise<TaskData[]>;
}
//# sourceMappingURL=task.service.d.ts.map