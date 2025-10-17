import { TaskTimeframe } from '../types';
export declare class CronService {
    static startScheduledTasks(): void;
    private static dailyReset;
    private static weeklyReset;
    private static monthlyReset;
    private static yearlyReset;
    private static decayTrackyStats;
    static runManualReset(timeframe: keyof typeof TaskTimeframe): Promise<{
        success: boolean;
        message: string;
    }>;
}
//# sourceMappingURL=cron.service.d.ts.map