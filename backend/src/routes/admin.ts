import { Router } from 'express';
import { CronService } from '../services/cron.service';
import { authenticateToken } from '../middleware/auth';
import { TaskTimeframe } from '../types';
import { isValidValue } from '../utils/validation';

const router = Router();

// Admin route for manual task resets (protected)
router.post('/reset/:timeframe', authenticateToken, async (req, res) => {
  try {
    const { timeframe } = req.params;
    
    if (!isValidValue(timeframe, TaskTimeframe)) {
      return res.status(400).json({ message: 'Invalid timeframe' });
    }

    const result = await CronService.runManualReset(timeframe as keyof typeof TaskTimeframe);
    
    if (result.success) {
      res.json({ message: result.message });
    } else {
      res.status(500).json({ message: result.message });
    }
  } catch (error: any) {
    console.error('Admin reset error:', error);
    res.status(500).json({ message: error.message || 'Failed to reset tasks' });
  }
});

export default router;

