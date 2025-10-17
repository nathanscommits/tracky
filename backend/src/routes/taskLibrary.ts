import { Router } from 'express';
import { TaskLibraryService } from '../services/taskLibrary.service';
import { authenticateToken } from '../middleware/auth';
import { TaskCategory, TaskTimeframe } from '../types';

const router = Router();

// Add task to library
router.post('/', authenticateToken, async (req, res) => {
  try {
    const { title, description, category, timeframe } = req.body;
    
    if (!title || !category || !timeframe) {
      return res.status(400).json({ message: 'Title, category, and timeframe are required' });
    }

    const taskLibrary = await TaskLibraryService.addToLibrary(
      req.user!.id, 
      title, 
      description, 
      category, 
      timeframe
    );
    
    res.status(201).json({
      taskLibrary,
      message: 'Task added to library successfully'
    });
  } catch (error: any) {
    console.error('Add to library error:', error);
    res.status(400).json({ message: error.message || 'Failed to add task to library' });
  }
});

// Get all library tasks
router.get('/', authenticateToken, async (req, res) => {
  try {
    const tasks = await TaskLibraryService.getTaskLibrary(req.user!.id);
    
    res.json({
      tasks,
      message: 'Task library retrieved successfully'
    });
  } catch (error: any) {
    console.error('Get library error:', error);
    res.status(500).json({ message: error.message || 'Failed to retrieve task library' });
  }
});

// Get library tasks by category
router.get('/category/:category', authenticateToken, async (req, res) => {
  try {
    const { category } = req.params;
    
    if (!Object.values(TaskCategory).includes(category as keyof typeof TaskCategory)) {
      return res.status(400).json({ message: 'Invalid category' });
    }

    const tasks = await TaskLibraryService.getTaskLibraryByCategory(
      req.user!.id, 
      category as keyof typeof TaskCategory
    );
    
    res.json({
      tasks,
      message: `${category} library tasks retrieved successfully`
    });
  } catch (error: any) {
    console.error('Get library by category error:', error);
    res.status(500).json({ message: error.message || 'Failed to retrieve library tasks' });
  }
});

// Get library tasks by timeframe
router.get('/timeframe/:timeframe', authenticateToken, async (req, res) => {
  try {
    const { timeframe } = req.params;
    
    if (!Object.values(TaskTimeframe).includes(timeframe as keyof typeof TaskTimeframe)) {
      return res.status(400).json({ message: 'Invalid timeframe' });
    }

    const tasks = await TaskLibraryService.getTaskLibraryByTimeframe(
      req.user!.id, 
      timeframe as keyof typeof TaskTimeframe
    );
    
    res.json({
      tasks,
      message: `${timeframe} library tasks retrieved successfully`
    });
  } catch (error: any) {
    console.error('Get library by timeframe error:', error);
    res.status(500).json({ message: error.message || 'Failed to retrieve library tasks' });
  }
});

// Search library tasks
router.get('/search', authenticateToken, async (req, res) => {
  try {
    const { q } = req.query;
    
    if (!q || typeof q !== 'string') {
      return res.status(400).json({ message: 'Search query is required' });
    }

    const tasks = await TaskLibraryService.searchTaskLibrary(req.user!.id, q);
    
    res.json({
      tasks,
      message: 'Library search completed successfully'
    });
  } catch (error: any) {
    console.error('Search library error:', error);
    res.status(500).json({ message: error.message || 'Failed to search library' });
  }
});

// Create task from library item
router.post('/:id/create-task', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    await TaskLibraryService.createTaskFromLibrary(req.user!.id, id);
    
    res.json({ message: 'Task created from library successfully' });
  } catch (error: any) {
    console.error('Create task from library error:', error);
    res.status(400).json({ message: error.message || 'Failed to create task from library' });
  }
});

// Delete from library
router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    await TaskLibraryService.deleteFromLibrary(req.user!.id, id);
    
    res.json({ message: 'Task removed from library successfully' });
  } catch (error: any) {
    console.error('Delete from library error:', error);
    res.status(404).json({ message: error.message || 'Failed to remove task from library' });
  }
});

export default router;

