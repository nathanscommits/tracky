"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tracky_service_1 = require("../services/tracky.service");
const auth_1 = require("../middleware/auth");
const router = (0, express_1.Router)();
// Get Tracky data (protected route)
router.get('/', auth_1.authenticateToken, async (req, res) => {
    try {
        const tracky = await tracky_service_1.TrackyService.getTracky(req.user.id);
        res.json({
            tracky,
            message: 'Tracky data retrieved successfully'
        });
    }
    catch (error) {
        console.error('Get Tracky error:', error);
        res.status(500).json({ message: error.message || 'Failed to retrieve Tracky data' });
    }
});
// Get Tracky mood (protected route)
router.get('/mood', auth_1.authenticateToken, async (req, res) => {
    try {
        const mood = await tracky_service_1.TrackyService.getTrackyMood(req.user.id);
        res.json({
            mood,
            message: 'Tracky mood retrieved successfully'
        });
    }
    catch (error) {
        console.error('Get Tracky mood error:', error);
        res.status(500).json({ message: error.message || 'Failed to retrieve Tracky mood' });
    }
});
// Get Tracky emotion (protected route)
router.get('/emotion', auth_1.authenticateToken, async (req, res) => {
    try {
        const emotion = await tracky_service_1.TrackyService.getTrackyEmotion(req.user.id);
        res.json({
            emotion,
            message: 'Tracky emotion retrieved successfully'
        });
    }
    catch (error) {
        console.error('Get Tracky emotion error:', error);
        res.status(500).json({ message: error.message || 'Failed to retrieve Tracky emotion' });
    }
});
exports.default = router;
//# sourceMappingURL=tracky.js.map