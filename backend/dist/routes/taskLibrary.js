"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const taskLibrary_service_1 = require("../services/taskLibrary.service");
const auth_1 = require("../middleware/auth");
const types_1 = require("../types");
const router = (0, express_1.Router)();
// Add task to library
router.post('/', auth_1.authenticateToken, async (req, res) => {
    try {
        const { title, description, category, timeframe } = req.body;
        if (!title || !category || !timeframe) {
            return res.status(400).json({ message: 'Title, category, and timeframe are required' });
        }
        const taskLibrary = await taskLibrary_service_1.TaskLibraryService.addToLibrary(req.user.id, title, description, category, timeframe);
        res.status(201).json({
            taskLibrary,
            message: 'Task added to library successfully'
        });
    }
    catch (error) {
        console.error('Add to library error:', error);
        res.status(400).json({ message: error.message || 'Failed to add task to library' });
    }
});
// Get all library tasks
router.get('/', auth_1.authenticateToken, async (req, res) => {
    try {
        const tasks = await taskLibrary_service_1.TaskLibraryService.getTaskLibrary(req.user.id);
        res.json({
            tasks,
            message: 'Task library retrieved successfully'
        });
    }
    catch (error) {
        console.error('Get library error:', error);
        res.status(500).json({ message: error.message || 'Failed to retrieve task library' });
    }
});
// Get library tasks by category
router.get('/category/:category', auth_1.authenticateToken, async (req, res) => {
    try {
        const { category } = req.params;
        if (!Object.values(types_1.TaskCategory).includes(category)) {
            return res.status(400).json({ message: 'Invalid category' });
        }
        const tasks = await taskLibrary_service_1.TaskLibraryService.getTaskLibraryByCategory(req.user.id, category);
        res.json({
            tasks,
            message: `${category} library tasks retrieved successfully`
        });
    }
    catch (error) {
        console.error('Get library by category error:', error);
        res.status(500).json({ message: error.message || 'Failed to retrieve library tasks' });
    }
});
// Get library tasks by timeframe
router.get('/timeframe/:timeframe', auth_1.authenticateToken, async (req, res) => {
    try {
        const { timeframe } = req.params;
        if (!Object.values(types_1.TaskTimeframe).includes(timeframe)) {
            return res.status(400).json({ message: 'Invalid timeframe' });
        }
        const tasks = await taskLibrary_service_1.TaskLibraryService.getTaskLibraryByTimeframe(req.user.id, timeframe);
        res.json({
            tasks,
            message: `${timeframe} library tasks retrieved successfully`
        });
    }
    catch (error) {
        console.error('Get library by timeframe error:', error);
        res.status(500).json({ message: error.message || 'Failed to retrieve library tasks' });
    }
});
// Search library tasks
router.get('/search', auth_1.authenticateToken, async (req, res) => {
    try {
        const { q } = req.query;
        if (!q || typeof q !== 'string') {
            return res.status(400).json({ message: 'Search query is required' });
        }
        const tasks = await taskLibrary_service_1.TaskLibraryService.searchTaskLibrary(req.user.id, q);
        res.json({
            tasks,
            message: 'Library search completed successfully'
        });
    }
    catch (error) {
        console.error('Search library error:', error);
        res.status(500).json({ message: error.message || 'Failed to search library' });
    }
});
// Create task from library item
router.post('/:id/create-task', auth_1.authenticateToken, async (req, res) => {
    try {
        const { id } = req.params;
        await taskLibrary_service_1.TaskLibraryService.createTaskFromLibrary(req.user.id, id);
        res.json({ message: 'Task created from library successfully' });
    }
    catch (error) {
        console.error('Create task from library error:', error);
        res.status(400).json({ message: error.message || 'Failed to create task from library' });
    }
});
// Delete from library
router.delete('/:id', auth_1.authenticateToken, async (req, res) => {
    try {
        const { id } = req.params;
        await taskLibrary_service_1.TaskLibraryService.deleteFromLibrary(req.user.id, id);
        res.json({ message: 'Task removed from library successfully' });
    }
    catch (error) {
        console.error('Delete from library error:', error);
        res.status(404).json({ message: error.message || 'Failed to remove task from library' });
    }
});
exports.default = router;
//# sourceMappingURL=taskLibrary.js.map