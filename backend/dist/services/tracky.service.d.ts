import { TaskCategory } from '../types';
import { TrackyData } from '../types';
export declare class TrackyService {
    static getTracky(userId: string): Promise<TrackyData>;
    static updateStatsFromTask(userId: string, taskCategory: keyof typeof TaskCategory): Promise<TrackyData>;
    private static checkEvolution;
    private static determineEvolutionPath;
    static decayStats(): Promise<void>;
    static getTrackyMood(userId: string): Promise<'happy' | 'neutral' | 'sad'>;
    static getTrackyEmotion(userId: string): Promise<'idle' | 'happy' | 'sad' | 'sleeping'>;
}
//# sourceMappingURL=tracky.service.d.ts.map