import { Router } from 'express';
import { TaskService } from '../services/task.service';
import { TrackyService } from '../services/tracky.service';
import { TaskLibraryService } from '../services/taskLibrary.service';
import { authenticateToken } from '../middleware/auth';
import { CreateTaskRequest, UpdateTaskRequest, TaskCategory, TaskTimeframe } from '../types';

const router = Router();

// Create a new task
router.post('/', authenticateToken, async (req, res) => {
  try {
    const taskData: CreateTaskRequest = req.body;
    
    if (!taskData.title || !taskData.category || !taskData.timeframe) {
      return res.status(400).json({ message: 'Title, category, and timeframe are required' });
    }

    const task = await TaskService.createTask(req.user!.id, taskData);
    
    // Add to task library when created
    await TaskLibraryService.addToLibrary(
      req.user!.id,
      task.title,
      task.description,
      task.category,
      task.timeframe
    );
    
    res.status(201).json({
      task,
      message: 'Task created successfully and added to library'
    });
  } catch (error: any) {
    console.error('Create task error:', error);
    res.status(400).json({ message: error.message || 'Failed to create task' });
  }
});

// Get all tasks with optional filters
router.get('/', authenticateToken, async (req, res) => {
  try {
    const { category, timeframe } = req.query;
    
    const filters: any = {};
    if (category && Object.values(TaskCategory).includes(category as keyof typeof TaskCategory)) {
      filters.category = category as keyof typeof TaskCategory;
    }
    if (timeframe && Object.values(TaskTimeframe).includes(timeframe as keyof typeof TaskTimeframe)) {
      filters.timeframe = timeframe as keyof typeof TaskTimeframe;
    }

    const tasks = await TaskService.getTasks(req.user!.id, filters);
    
    res.json({
      tasks,
      message: 'Tasks retrieved successfully'
    });
  } catch (error: any) {
    console.error('Get tasks error:', error);
    res.status(500).json({ message: error.message || 'Failed to retrieve tasks' });
  }
});

// Get tasks by timeframe
router.get('/timeframe/:timeframe', authenticateToken, async (req, res) => {
  try {
    const { timeframe } = req.params;
    
    if (!Object.values(TaskTimeframe).includes(timeframe as keyof typeof TaskTimeframe)) {
      return res.status(400).json({ message: 'Invalid timeframe' });
    }

    let tasks;
    switch (timeframe) {
      case TaskTimeframe.DAILY:
        tasks = await TaskService.getTodayTasks(req.user!.id);
        break;
      case TaskTimeframe.WEEKLY:
        tasks = await TaskService.getWeeklyTasks(req.user!.id);
        break;
      case TaskTimeframe.MONTHLY:
        tasks = await TaskService.getMonthlyTasks(req.user!.id);
        break;
      case TaskTimeframe.YEARLY:
        tasks = await TaskService.getYearlyTasks(req.user!.id);
        break;
      case TaskTimeframe.ONE_TIME:
        tasks = await TaskService.getOneTimeTasks(req.user!.id);
        break;
      default:
        return res.status(400).json({ message: 'Invalid timeframe' });
    }
    
    res.json({
      tasks,
      message: `${timeframe} tasks retrieved successfully`
    });
  } catch (error: any) {
    console.error('Get tasks by timeframe error:', error);
    res.status(500).json({ message: error.message || 'Failed to retrieve tasks' });
  }
});

// Get tasks by category
router.get('/category/:category', authenticateToken, async (req, res) => {
  try {
    const { category } = req.params;
    
    if (!Object.values(TaskCategory).includes(category as keyof typeof TaskCategory)) {
      return res.status(400).json({ message: 'Invalid category' });
    }

    const tasks = await TaskService.getTasksByCategory(req.user!.id, category as keyof typeof TaskCategory);
    
    res.json({
      tasks,
      message: `${category} tasks retrieved successfully`
    });
  } catch (error: any) {
    console.error('Get tasks by category error:', error);
    res.status(500).json({ message: error.message || 'Failed to retrieve tasks' });
  }
});

// Get a specific task
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const task = await TaskService.getTask(req.user!.id, id);
    
    res.json({
      task,
      message: 'Task retrieved successfully'
    });
  } catch (error: any) {
    console.error('Get task error:', error);
    res.status(404).json({ message: error.message || 'Task not found' });
  }
});

// Update a task
router.put('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const updates: UpdateTaskRequest = req.body;
    
    const task = await TaskService.updateTask(req.user!.id, id, updates);
    
    res.json({
      task,
      message: 'Task updated successfully'
    });
  } catch (error: any) {
    console.error('Update task error:', error);
    res.status(400).json({ message: error.message || 'Failed to update task' });
  }
});

// Delete a task
router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    await TaskService.deleteTask(req.user!.id, id);
    
    res.json({ message: 'Task deleted successfully' });
  } catch (error: any) {
    console.error('Delete task error:', error);
    res.status(404).json({ message: error.message || 'Failed to delete task' });
  }
});

// Complete a task
router.post('/:id/complete', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    
    // Complete the task
    const result = await TaskService.completeTask(req.user!.id, id);
    
    // Update Tracky stats
    const tracky = await TrackyService.updateStatsFromTask(req.user!.id, result.task.category);
    
    res.json({
      task: result.task,
      tracky,
      message: 'Task completed successfully! Tracky stats updated.'
    });
  } catch (error: any) {
    console.error('Complete task error:', error);
    res.status(400).json({ message: error.message || 'Failed to complete task' });
  }
});

export default router;

