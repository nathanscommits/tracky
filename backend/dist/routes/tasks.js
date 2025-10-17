"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const task_service_1 = require("../services/task.service");
const tracky_service_1 = require("../services/tracky.service");
const taskLibrary_service_1 = require("../services/taskLibrary.service");
const auth_1 = require("../middleware/auth");
const types_1 = require("../types");
const router = (0, express_1.Router)();
// Create a new task
router.post('/', auth_1.authenticateToken, async (req, res) => {
    try {
        const taskData = req.body;
        if (!taskData.title || !taskData.category || !taskData.timeframe) {
            return res.status(400).json({ message: 'Title, category, and timeframe are required' });
        }
        const task = await task_service_1.TaskService.createTask(req.user.id, taskData);
        // Add to task library when created
        await taskLibrary_service_1.TaskLibraryService.addToLibrary(req.user.id, task.title, task.description, task.category, task.timeframe);
        res.status(201).json({
            task,
            message: 'Task created successfully and added to library'
        });
    }
    catch (error) {
        console.error('Create task error:', error);
        res.status(400).json({ message: error.message || 'Failed to create task' });
    }
});
// Get all tasks with optional filters
router.get('/', auth_1.authenticateToken, async (req, res) => {
    try {
        const { category, timeframe } = req.query;
        const filters = {};
        if (category && Object.values(types_1.TaskCategory).includes(category)) {
            filters.category = category;
        }
        if (timeframe && Object.values(types_1.TaskTimeframe).includes(timeframe)) {
            filters.timeframe = timeframe;
        }
        const tasks = await task_service_1.TaskService.getTasks(req.user.id, filters);
        res.json({
            tasks,
            message: 'Tasks retrieved successfully'
        });
    }
    catch (error) {
        console.error('Get tasks error:', error);
        res.status(500).json({ message: error.message || 'Failed to retrieve tasks' });
    }
});
// Get tasks by timeframe
router.get('/timeframe/:timeframe', auth_1.authenticateToken, async (req, res) => {
    try {
        const { timeframe } = req.params;
        if (!Object.values(types_1.TaskTimeframe).includes(timeframe)) {
            return res.status(400).json({ message: 'Invalid timeframe' });
        }
        let tasks;
        switch (timeframe) {
            case types_1.TaskTimeframe.DAILY:
                tasks = await task_service_1.TaskService.getTodayTasks(req.user.id);
                break;
            case types_1.TaskTimeframe.WEEKLY:
                tasks = await task_service_1.TaskService.getWeeklyTasks(req.user.id);
                break;
            case types_1.TaskTimeframe.MONTHLY:
                tasks = await task_service_1.TaskService.getMonthlyTasks(req.user.id);
                break;
            case types_1.TaskTimeframe.YEARLY:
                tasks = await task_service_1.TaskService.getYearlyTasks(req.user.id);
                break;
            case types_1.TaskTimeframe.ONE_TIME:
                tasks = await task_service_1.TaskService.getOneTimeTasks(req.user.id);
                break;
            default:
                return res.status(400).json({ message: 'Invalid timeframe' });
        }
        res.json({
            tasks,
            message: `${timeframe} tasks retrieved successfully`
        });
    }
    catch (error) {
        console.error('Get tasks by timeframe error:', error);
        res.status(500).json({ message: error.message || 'Failed to retrieve tasks' });
    }
});
// Get tasks by category
router.get('/category/:category', auth_1.authenticateToken, async (req, res) => {
    try {
        const { category } = req.params;
        if (!Object.values(types_1.TaskCategory).includes(category)) {
            return res.status(400).json({ message: 'Invalid category' });
        }
        const tasks = await task_service_1.TaskService.getTasksByCategory(req.user.id, category);
        res.json({
            tasks,
            message: `${category} tasks retrieved successfully`
        });
    }
    catch (error) {
        console.error('Get tasks by category error:', error);
        res.status(500).json({ message: error.message || 'Failed to retrieve tasks' });
    }
});
// Get a specific task
router.get('/:id', auth_1.authenticateToken, async (req, res) => {
    try {
        const { id } = req.params;
        const task = await task_service_1.TaskService.getTask(req.user.id, id);
        res.json({
            task,
            message: 'Task retrieved successfully'
        });
    }
    catch (error) {
        console.error('Get task error:', error);
        res.status(404).json({ message: error.message || 'Task not found' });
    }
});
// Update a task
router.put('/:id', auth_1.authenticateToken, async (req, res) => {
    try {
        const { id } = req.params;
        const updates = req.body;
        const task = await task_service_1.TaskService.updateTask(req.user.id, id, updates);
        res.json({
            task,
            message: 'Task updated successfully'
        });
    }
    catch (error) {
        console.error('Update task error:', error);
        res.status(400).json({ message: error.message || 'Failed to update task' });
    }
});
// Delete a task
router.delete('/:id', auth_1.authenticateToken, async (req, res) => {
    try {
        const { id } = req.params;
        await task_service_1.TaskService.deleteTask(req.user.id, id);
        res.json({ message: 'Task deleted successfully' });
    }
    catch (error) {
        console.error('Delete task error:', error);
        res.status(404).json({ message: error.message || 'Failed to delete task' });
    }
});
// Complete a task
router.post('/:id/complete', auth_1.authenticateToken, async (req, res) => {
    try {
        const { id } = req.params;
        // Complete the task
        const result = await task_service_1.TaskService.completeTask(req.user.id, id);
        // Update Tracky stats
        const tracky = await tracky_service_1.TrackyService.updateStatsFromTask(req.user.id, result.task.category);
        res.json({
            task: result.task,
            tracky,
            message: 'Task completed successfully! Tracky stats updated.'
        });
    }
    catch (error) {
        console.error('Complete task error:', error);
        res.status(400).json({ message: error.message || 'Failed to complete task' });
    }
});
exports.default = router;
//# sourceMappingURL=tasks.js.map