"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const cron_service_1 = require("../services/cron.service");
const auth_1 = require("../middleware/auth");
const types_1 = require("../types");
const router = (0, express_1.Router)();
// Admin route for manual task resets (protected)
router.post('/reset/:timeframe', auth_1.authenticateToken, async (req, res) => {
    try {
        const { timeframe } = req.params;
        if (!Object.values(types_1.TaskTimeframe).includes(timeframe)) {
            return res.status(400).json({ message: 'Invalid timeframe' });
        }
        const result = await cron_service_1.CronService.runManualReset(timeframe);
        if (result.success) {
            res.json({ message: result.message });
        }
        else {
            res.status(500).json({ message: result.message });
        }
    }
    catch (error) {
        console.error('Admin reset error:', error);
        res.status(500).json({ message: error.message || 'Failed to reset tasks' });
    }
});
exports.default = router;
//# sourceMappingURL=admin.js.map