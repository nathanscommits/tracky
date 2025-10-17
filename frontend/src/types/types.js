// All types and constants in a single JavaScript file for browser compatibility

// Constants
export const TASK_CATEGORY_COLORS = {
  HYGIENE: '#3b82f6',
  DIET_FITNESS: '#10b981',
  SOCIAL: '#f59e0b',
  CLEANING: '#8b5cf6',
  HOBBY_CAREER: '#ef4444',
};

export const TASK_CATEGORY_LABELS = {
  HYGIENE: 'Hygiene',
  DIET_FITNESS: 'Diet & Fitness',
  SOCIAL: 'Social',
  CLEANING: 'Cleaning',
  HOBBY_CAREER: 'Hobby & Career',
};

export const TASK_TIMEFRAME_LABELS = {
  DAILY: 'Daily',
  WEEKLY: 'Weekly',
  MONTHLY: 'Monthly',
  YEARLY: 'Yearly',
  ONE_TIME: 'One Time',
};

export const EVOLUTION_PATH_LABELS = {
  ATHLETIC: 'Athletic',
  SCHOLAR: 'Scholar',
  SOCIAL_BUTTERFLY: 'Social Butterfly',
  BALANCED: 'Balanced',
};

// Type definitions (as JSDoc comments for TypeScript compatibility)
/**
 * @typedef {Object} User
 * @property {string} id
 * @property {string} email
 */

/**
 * @typedef {Object} TrackyStats
 * @property {number} hygiene
 * @property {number} health
 * @property {number} social
 * @property {number} environment
 * @property {number} entertainment
 */

/**
 * @typedef {Object} Tracky
 * @property {string} id
 * @property {'EGG'|'BABY'|'ADULT'} stage
 * @property {'ATHLETIC'|'SCHOLAR'|'SOCIAL_BUTTERFLY'|'BALANCED'|null} evolutionPath
 * @property {number} exp
 * @property {TrackyStats} stats
 * @property {number} tasksCompletedForHatching
 */

/**
 * @typedef {Object} Task
 * @property {string} id
 * @property {string} title
 * @property {string|null} description
 * @property {'HYGIENE'|'DIET_FITNESS'|'SOCIAL'|'CLEANING'|'HOBBY_CAREER'} category
 * @property {'DAILY'|'WEEKLY'|'MONTHLY'|'YEARLY'|'ONE_TIME'} timeframe
 * @property {boolean} isRepeatable
 * @property {number} completedCount
 * @property {string} createdAt
 * @property {string} updatedAt
 */

/**
 * @typedef {Object} TaskLibrary
 * @property {string} id
 * @property {string} title
 * @property {string|null} description
 * @property {'HYGIENE'|'DIET_FITNESS'|'SOCIAL'|'CLEANING'|'HOBBY_CAREER'} category
 * @property {'DAILY'|'WEEKLY'|'MONTHLY'|'YEARLY'|'ONE_TIME'} timeframe
 * @property {string} createdAt
 */

/**
 * @typedef {Object} AuthResponse
 * @property {string} message
 * @property {User} user
 * @property {string} token
 * @property {Tracky} tracky
 */

/**
 * @typedef {Object} TasksResponse
 * @property {string} message
 * @property {Task[]} tasks
 */

/**
 * @typedef {Object} TaskResponse
 * @property {string} message
 * @property {Task} task
 */

/**
 * @typedef {Object} TrackyResponse
 * @property {string} message
 * @property {Tracky} tracky
 */

/**
 * @typedef {Object} TaskLibraryResponse
 * @property {string} message
 * @property {TaskLibrary[]} tasks
 */

/**
 * @typedef {Object} LoginForm
 * @property {string} email
 * @property {string} password
 */

/**
 * @typedef {Object} RegisterForm
 * @property {string} email
 * @property {string} password
 * @property {string} confirmPassword
 */

/**
 * @typedef {Object} CreateTaskForm
 * @property {string} title
 * @property {string} [description]
 * @property {'HYGIENE'|'DIET_FITNESS'|'SOCIAL'|'CLEANING'|'HOBBY_CAREER'} category
 * @property {'DAILY'|'WEEKLY'|'MONTHLY'|'YEARLY'|'ONE_TIME'} timeframe
 * @property {boolean} [isRepeatable]
 */
