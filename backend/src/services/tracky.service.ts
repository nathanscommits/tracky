import { PrismaClient } from '@prisma/client';
import { TrackyStage, EvolutionPath, TaskCategory } from '../types';
import { 
  TrackyData, 
  TrackyStats, 
  HATCHING_REQUIREMENT, 
  ADULT_EXP_REQUIREMENT, 
  STAT_DECAY_PER_DAY,
  TASK_COMPLETION_BONUS,
  EVOLUTION_STAT_MAPPING 
} from '../types';

const prisma = new PrismaClient();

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

    // Calculate stat increase based on task category
    const statUpdates: Partial<{
      hygiene: number;
      health: number;
      social: number;
      environment: number;
      entertainment: number;
    }> = {};

    // Map task categories to Tracky stats
    switch (taskCategory) {
      case TaskCategory.HYGIENE:
        statUpdates.hygiene = Math.min(100, tracky.hygiene + TASK_COMPLETION_BONUS);
        break;
      case TaskCategory.DIET_FITNESS:
        statUpdates.health = Math.min(100, tracky.health + TASK_COMPLETION_BONUS);
        break;
      case TaskCategory.SOCIAL:
        statUpdates.social = Math.min(100, tracky.social + TASK_COMPLETION_BONUS);
        break;
      case TaskCategory.CLEANING:
        statUpdates.environment = Math.min(100, tracky.environment + TASK_COMPLETION_BONUS);
        break;
      case TaskCategory.HOBBY_CAREER:
        statUpdates.entertainment = Math.min(100, tracky.entertainment + TASK_COMPLETION_BONUS);
        break;
    }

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

    // Check for egg hatching
    if (currentTracky.stage === TrackyStage.EGG) {
      const newTasksCompleted = currentTracky.tasksCompletedForHatching + 1;
      if (newTasksCompleted >= HATCHING_REQUIREMENT) {
        updates.stage = TrackyStage.BABY;
        updates.tasksCompletedForHatching = newTasksCompleted;
      } else {
        updates.tasksCompletedForHatching = newTasksCompleted;
      }
    }

    // Check for baby to adult evolution
    if (currentTracky.stage === TrackyStage.BABY && newExp >= ADULT_EXP_REQUIREMENT) {
      updates.stage = TrackyStage.ADULT;
      
      // Determine evolution path based on dominant stat
      const allStats = {
        hygiene: statUpdates.hygiene ?? currentTracky.hygiene,
        health: statUpdates.health ?? currentTracky.health,
        social: statUpdates.social ?? currentTracky.social,
        environment: statUpdates.environment ?? currentTracky.environment,
        entertainment: statUpdates.entertainment ?? currentTracky.entertainment,
      };

      const evolutionPath = this.determineEvolutionPath(allStats);
      updates.evolutionPath = evolutionPath;
    }

    return updates;
  }

  private static determineEvolutionPath(stats: TrackyStats): keyof typeof EvolutionPath {
    const statValues = [
      { category: TaskCategory.DIET_FITNESS, value: stats.health },
      { category: TaskCategory.HOBBY_CAREER, value: stats.entertainment },
      { category: TaskCategory.SOCIAL, value: stats.social },
    ];

    // Sort by value to find dominant category
    statValues.sort((a, b) => b.value - a.value);

    // Check if there's a clear dominant stat (at least 20 points higher than others)
    const [highest, second] = statValues;
    
    if (highest.value - second.value >= 20) {
      // Map category to evolution path
      switch (highest.category) {
        case TaskCategory.DIET_FITNESS:
          return EvolutionPath.ATHLETIC;
        case TaskCategory.HOBBY_CAREER:
          return EvolutionPath.SCHOLAR;
        case TaskCategory.SOCIAL:
          return EvolutionPath.SOCIAL_BUTTERFLY;
      }
    }

    // Default to balanced if no clear dominant stat
    return EvolutionPath.BALANCED;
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

