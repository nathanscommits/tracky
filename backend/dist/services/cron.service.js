"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CronService = void 0;
const node_cron_1 = __importDefault(require("node-cron"));
const client_1 = require("@prisma/client");
const types_1 = require("../types");
const tracky_service_1 = require("./tracky.service");
const prisma = new client_1.PrismaClient();
class CronService {
    static startScheduledTasks() {
        console.log('🕐 Starting scheduled tasks...');
        // Daily reset at midnight (00:00)
        node_cron_1.default.schedule('0 0 * * *', async () => {
            console.log('🌅 Running daily reset tasks...');
            await this.dailyReset();
        });
        // Weekly reset on Monday at 00:00
        node_cron_1.default.schedule('0 0 * * 1', async () => {
            console.log('📅 Running weekly reset tasks...');
            await this.weeklyReset();
        });
        // Monthly reset on the 1st at 00:00
        node_cron_1.default.schedule('0 0 1 * *', async () => {
            console.log('📆 Running monthly reset tasks...');
            await this.monthlyReset();
        });
        // Yearly reset on January 1st at 00:00
        node_cron_1.default.schedule('0 0 1 1 *', async () => {
            console.log('🎆 Running yearly reset tasks...');
            await this.yearlyReset();
        });
        // Tracky stats decay - daily at 01:00
        node_cron_1.default.schedule('0 1 * * *', async () => {
            console.log('📉 Running Tracky stats decay...');
            await this.decayTrackyStats();
        });
        console.log('✅ All scheduled tasks started');
    }
    static async dailyReset() {
        try {
            // Reset daily tasks completion count
            await prisma.task.updateMany({
                where: {
                    timeframe: types_1.TaskTimeframe.DAILY
                },
                data: {
                    completedCount: 0
                }
            });
            // Clear completed tasks for daily tasks
            await prisma.completedTask.deleteMany({
                where: {
                    task: {
                        timeframe: types_1.TaskTimeframe.DAILY
                    }
                }
            });
            console.log('✅ Daily reset completed');
        }
        catch (error) {
            console.error('❌ Error during daily reset:', error);
        }
    }
    static async weeklyReset() {
        try {
            // Reset weekly tasks completion count
            await prisma.task.updateMany({
                where: {
                    timeframe: types_1.TaskTimeframe.WEEKLY
                },
                data: {
                    completedCount: 0
                }
            });
            // Clear completed tasks for weekly tasks
            await prisma.completedTask.deleteMany({
                where: {
                    task: {
                        timeframe: types_1.TaskTimeframe.WEEKLY
                    }
                }
            });
            console.log('✅ Weekly reset completed');
        }
        catch (error) {
            console.error('❌ Error during weekly reset:', error);
        }
    }
    static async monthlyReset() {
        try {
            // Reset monthly tasks completion count
            await prisma.task.updateMany({
                where: {
                    timeframe: types_1.TaskTimeframe.MONTHLY
                },
                data: {
                    completedCount: 0
                }
            });
            // Clear completed tasks for monthly tasks
            await prisma.completedTask.deleteMany({
                where: {
                    task: {
                        timeframe: types_1.TaskTimeframe.MONTHLY
                    }
                }
            });
            console.log('✅ Monthly reset completed');
        }
        catch (error) {
            console.error('❌ Error during monthly reset:', error);
        }
    }
    static async yearlyReset() {
        try {
            // Reset yearly tasks completion count
            await prisma.task.updateMany({
                where: {
                    timeframe: types_1.TaskTimeframe.YEARLY
                },
                data: {
                    completedCount: 0
                }
            });
            // Clear completed tasks for yearly tasks
            await prisma.completedTask.deleteMany({
                where: {
                    task: {
                        timeframe: types_1.TaskTimeframe.YEARLY
                    }
                }
            });
            console.log('✅ Yearly reset completed');
        }
        catch (error) {
            console.error('❌ Error during yearly reset:', error);
        }
    }
    static async decayTrackyStats() {
        try {
            await tracky_service_1.TrackyService.decayStats();
            console.log('✅ Tracky stats decay completed');
        }
        catch (error) {
            console.error('❌ Error during Tracky stats decay:', error);
        }
    }
    static async runManualReset(timeframe) {
        try {
            switch (timeframe) {
                case types_1.TaskTimeframe.DAILY:
                    await this.dailyReset();
                    break;
                case types_1.TaskTimeframe.WEEKLY:
                    await this.weeklyReset();
                    break;
                case types_1.TaskTimeframe.MONTHLY:
                    await this.monthlyReset();
                    break;
                case types_1.TaskTimeframe.YEARLY:
                    await this.yearlyReset();
                    break;
                default:
                    throw new Error(`Invalid timeframe: ${timeframe}`);
            }
            return { success: true, message: `${timeframe} reset completed` };
        }
        catch (error) {
            console.error(`Error during manual ${timeframe} reset:`, error);
            return { success: false, message: `Failed to reset ${timeframe} tasks` };
        }
    }
}
exports.CronService = CronService;
//# sourceMappingURL=cron.service.js.map