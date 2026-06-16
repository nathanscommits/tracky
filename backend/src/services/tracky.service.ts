import { PrismaClient } from '@prisma/client';
import { TrackyStage, EvolutionPath, TaskCategory } from '../types';
import { 
  TrackyData, 
  TrackyStats, 
  HATCHING_REQUIREMENT, 
  ADULT_EXP_REQUIREMENT, 
  STAT_DECAY_PER_DAY,
  TASK_COMPLETION_BONUS,
} from '../types';

const prisma = new PrismaClient();

const CATEGORY_TO_STAT: Record<string, keyof TrackyStats> = {
  [TaskCategory.HYGIENE]: 'hygiene',
  [TaskCategory.DIET_FITNESS]: 'health',
  [TaskCategory.SOCIAL]: 'social',
  [TaskCategory.CLEANING]: 'environment',
  [TaskCategory.HOBBY_CAREER]: 'entertainment',
};

export class TrackyService {
  static async getTracky(userId: string): Promise<TrackyData> {
    const tracky = await prisma.tracky.findUnique({
      where: { userId }
    });

    if (!tracky) {
      throw new Error('Tracky not found for user');
    }

    return {
      id: tracky.id,
      stage: tracky.stage,
      evolutionPath: tracky.evolutionPath,
      exp: tracky.exp,
      stats: {
        hygiene: tracky.hygiene,
        health: tracky.health,
        social: tracky.social,
        environment: tracky.environment,
        entertainment: tracky.entertainment,
      },
      tasksCompletedForHatching: tracky.tasksCompletedForHatching,
    };
  }

  static async updateStatsFromTask(userId: string, taskCategory: keyof typeof TaskCategory): Promise<TrackyData> {
    const tracky = await prisma.tracky.findUnique({
      where: { userId }
    });

    if (!tracky) {
      throw new Error('Tracky not found for user');
    }

    const statField = CATEGORY_TO_STAT[taskCategory];
    const oldValue = tracky[statField] as number;
    const statUpdates = statField
      ? { [statField]: Math.min(100, oldValue + TASK_COMPLETION_BONUS) }
      : {};

    // Add EXP
    const expIncrease = 50; // Base EXP per task
    const newExp = tracky.exp + expIncrease;

    // Check for evolution
    const evolutionUpdates = await this.checkEvolution(tracky, newExp, statUpdates);

    // Update Tracky
    const updatedTracky = await prisma.tracky.update({
      where: { userId },
      data: {
        ...statUpdates,
        exp: newExp,
        ...evolutionUpdates,
      }
    });

    return {
      id: updatedTracky.id,
      stage: updatedTracky.stage,
      evolutionPath: updatedTracky.evolutionPath,
      exp: updatedTracky.exp,
      stats: {
        hygiene: updatedTracky.hygiene,
        health: updatedTracky.health,
        social: updatedTracky.social,
        environment: updatedTracky.environment,
        entertainment: updatedTracky.entertainment,
      },
      tasksCompletedForHatching: updatedTracky.tasksCompletedForHatching,
    };
  }

  private static async checkEvolution(
    currentTracky: any, 
    newExp: number, 
    statUpdates: any
  ): Promise<Partial<any>> {
    const updates: any = {};

    if (currentTracky.stage === TrackyStage.EGG) {
      const count = currentTracky.tasksCompletedForHatching + 1;
      updates.tasksCompletedForHatching = count;
      if (count >= HATCHING_REQUIREMENT) updates.stage = TrackyStage.BABY;
    }

    if (currentTracky.stage === TrackyStage.BABY && newExp >= ADULT_EXP_REQUIREMENT) {
      updates.stage = TrackyStage.ADULT;
      const stats: TrackyStats = {
        hygiene: statUpdates.hygiene ?? currentTracky.hygiene,
        health: statUpdates.health ?? currentTracky.health,
        social: statUpdates.social ?? currentTracky.social,
        environment: statUpdates.environment ?? currentTracky.environment,
        entertainment: statUpdates.entertainment ?? currentTracky.entertainment,
      };
      updates.evolutionPath = this.determineEvolutionPath(stats);
    }

    return updates;
  }

  private static readonly CATEGORY_TO_PATH: Record<string, keyof typeof EvolutionPath> = {
    [TaskCategory.DIET_FITNESS]: EvolutionPath.ATHLETIC,
    [TaskCategory.HOBBY_CAREER]: EvolutionPath.SCHOLAR,
    [TaskCategory.SOCIAL]: EvolutionPath.SOCIAL_BUTTERFLY,
  };

  private static determineEvolutionPath(stats: TrackyStats): keyof typeof EvolutionPath {
    const entries = [
      { category: TaskCategory.DIET_FITNESS, value: stats.health },
      { category: TaskCategory.HOBBY_CAREER, value: stats.entertainment },
      { category: TaskCategory.SOCIAL, value: stats.social },
    ].sort((a, b) => b.value - a.value);

    const [highest, second] = entries;
    const isDominant = highest.value - second.value >= 20;

    return isDominant ? this.CATEGORY_TO_PATH[highest.category] : EvolutionPath.BALANCED;
  }

  static async decayStats(): Promise<void> {
    // This would typically be called by a cron job daily
    const trackies = await prisma.tracky.findMany({
      where: {
        stage: {
          in: [TrackyStage.BABY, TrackyStage.ADULT]
        }
      }
    });

    for (const tracky of trackies) {
      const decayedStats = {
        hygiene: Math.max(0, tracky.hygiene - STAT_DECAY_PER_DAY),
        health: Math.max(0, tracky.health - STAT_DECAY_PER_DAY),
        social: Math.max(0, tracky.social - STAT_DECAY_PER_DAY),
        environment: Math.max(0, tracky.environment - STAT_DECAY_PER_DAY),
        entertainment: Math.max(0, tracky.entertainment - STAT_DECAY_PER_DAY),
      };

      await prisma.tracky.update({
        where: { id: tracky.id },
        data: decayedStats
      });
    }
  }

  static async getTrackyMood(userId: string): Promise<'happy' | 'neutral' | 'sad'> {
    const tracky = await this.getTracky(userId);
    const stats = tracky.stats;
    
    const averageStat = (stats.hygiene + stats.health + stats.social + stats.environment + stats.entertainment) / 5;
    
    if (averageStat >= 70) return 'happy';
    if (averageStat >= 40) return 'neutral';
    return 'sad';
  }

  static async getTrackyEmotion(userId: string): Promise<'idle' | 'happy' | 'sad' | 'sleeping'> {
    const mood = await this.getTrackyMood(userId);
    
    // Simple logic for now - can be enhanced with time-based sleeping, etc.
    const hour = new Date().getHours();
    if (hour >= 22 || hour <= 6) {
      return 'sleeping';
    }
    
    return mood === 'happy' ? 'happy' : mood === 'sad' ? 'sad' : 'idle';
  }
}

