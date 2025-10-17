import cron from 'node-cron';
import { PrismaClient } from '@prisma/client';
import { TaskTimeframe } from '../types';
import { TrackyService } from './tracky.service';

const prisma = new PrismaClient();

export class CronService {
  static startScheduledTasks() {
    console.log('🕐 Starting scheduled tasks...');

    // Daily reset at midnight (00:00)
    cron.schedule('0 0 * * *', async () => {
      console.log('🌅 Running daily reset tasks...');
      await this.dailyReset();
    });

    // Weekly reset on Monday at 00:00
    cron.schedule('0 0 * * 1', async () => {
      console.log('📅 Running weekly reset tasks...');
      await this.weeklyReset();
    });

    // Monthly reset on the 1st at 00:00
    cron.schedule('0 0 1 * *', async () => {
      console.log('📆 Running monthly reset tasks...');
      await this.monthlyReset();
    });

    // Yearly reset on January 1st at 00:00
    cron.schedule('0 0 1 1 *', async () => {
      console.log('🎆 Running yearly reset tasks...');
      await this.yearlyReset();
    });

    // Tracky stats decay - daily at 01:00
    cron.schedule('0 1 * * *', async () => {
      console.log('📉 Running Tracky stats decay...');
      await this.decayTrackyStats();
    });

    console.log('✅ All scheduled tasks started');
  }

  private static async dailyReset() {
    try {
      // Reset daily tasks completion count
      await prisma.task.updateMany({
        where: {
          timeframe: TaskTimeframe.DAILY
        },
        data: {
          completedCount: 0
        }
      });

      // Clear completed tasks for daily tasks
      await prisma.completedTask.deleteMany({
        where: {
          task: {
            timeframe: TaskTimeframe.DAILY
          }
        }
      });

      console.log('✅ Daily reset completed');
    } catch (error) {
      console.error('❌ Error during daily reset:', error);
    }
  }

  private static async weeklyReset() {
    try {
      // Reset weekly tasks completion count
      await prisma.task.updateMany({
        where: {
          timeframe: TaskTimeframe.WEEKLY
        },
        data: {
          completedCount: 0
        }
      });

      // Clear completed tasks for weekly tasks
      await prisma.completedTask.deleteMany({
        where: {
          task: {
            timeframe: TaskTimeframe.WEEKLY
          }
        }
      });

      console.log('✅ Weekly reset completed');
    } catch (error) {
      console.error('❌ Error during weekly reset:', error);
    }
  }

  private static async monthlyReset() {
    try {
      // Reset monthly tasks completion count
      await prisma.task.updateMany({
        where: {
          timeframe: TaskTimeframe.MONTHLY
        },
        data: {
          completedCount: 0
        }
      });

      // Clear completed tasks for monthly tasks
      await prisma.completedTask.deleteMany({
        where: {
          task: {
            timeframe: TaskTimeframe.MONTHLY
          }
        }
      });

      console.log('✅ Monthly reset completed');
    } catch (error) {
      console.error('❌ Error during monthly reset:', error);
    }
  }

  private static async yearlyReset() {
    try {
      // Reset yearly tasks completion count
      await prisma.task.updateMany({
        where: {
          timeframe: TaskTimeframe.YEARLY
        },
        data: {
          completedCount: 0
        }
      });

      // Clear completed tasks for yearly tasks
      await prisma.completedTask.deleteMany({
        where: {
          task: {
            timeframe: TaskTimeframe.YEARLY
          }
        }
      });

      console.log('✅ Yearly reset completed');
    } catch (error) {
      console.error('❌ Error during yearly reset:', error);
    }
  }

  private static async decayTrackyStats() {
    try {
      await TrackyService.decayStats();
      console.log('✅ Tracky stats decay completed');
    } catch (error) {
      console.error('❌ Error during Tracky stats decay:', error);
    }
  }

  static async runManualReset(timeframe: keyof typeof TaskTimeframe) {
    try {
      switch (timeframe) {
        case TaskTimeframe.DAILY:
          await this.dailyReset();
          break;
        case TaskTimeframe.WEEKLY:
          await this.weeklyReset();
          break;
        case TaskTimeframe.MONTHLY:
          await this.monthlyReset();
          break;
        case TaskTimeframe.YEARLY:
          await this.yearlyReset();
          break;
        default:
          throw new Error(`Invalid timeframe: ${timeframe}`);
      }
      return { success: true, message: `${timeframe} reset completed` };
    } catch (error) {
      console.error(`Error during manual ${timeframe} reset:`, error);
      return { success: false, message: `Failed to reset ${timeframe} tasks` };
    }
  }
}

