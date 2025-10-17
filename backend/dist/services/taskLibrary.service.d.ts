import { TaskLibraryData, TaskCategory, TaskTimeframe } from '../types';
export declare class TaskLibraryService {
    static addToLibrary(userId: string, title: string, description: string | null, category: keyof typeof TaskCategory, timeframe: keyof typeof TaskTimeframe): Promise<TaskLibraryData>;
    static getTaskLibrary(userId: string): Promise<TaskLibraryData[]>;
    static getTaskLibraryByCategory(userId: string, category: keyof typeof TaskCategory): Promise<TaskLibraryData[]>;
    static getTaskLibraryByTimeframe(userId: string, timeframe: keyof typeof TaskTimeframe): Promise<TaskLibraryData[]>;
    static createTaskFromLibrary(userId: string, libraryId: string): Promise<void>;
    static deleteFromLibrary(userId: string, libraryId: string): Promise<void>;
    static searchTaskLibrary(userId: string, searchTerm: string): Promise<TaskLibraryData[]>;
}
//# sourceMappingURL=taskLibrary.service.d.ts.map