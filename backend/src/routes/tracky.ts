import { Router } from 'express';
import { TrackyService } from '../services/tracky.service';
import { authenticateToken } from '../middleware/auth';

const router = Router();

// Get Tracky data (protected route)
router.get('/', authenticateToken, async (req, res) => {
  try {
    const tracky = await TrackyService.getTracky(req.user!.id);
    
    res.json({
      tracky,
      message: 'Tracky data retrieved successfully'
    });
  } catch (error: any) {
    console.error('Get Tracky error:', error);
    res.status(500).json({ message: error.message || 'Failed to retrieve Tracky data' });
  }
});

// Get Tracky mood (protected route)
router.get('/mood', authenticateToken, async (req, res) => {
  try {
    const mood = await TrackyService.getTrackyMood(req.user!.id);
    
    res.json({
      mood,
      message: 'Tracky mood retrieved successfully'
    });
  } catch (error: any) {
    console.error('Get Tracky mood error:', error);
    res.status(500).json({ message: error.message || 'Failed to retrieve Tracky mood' });
  }
});

// Get Tracky emotion (protected route)
router.get('/emotion', authenticateToken, async (req, res) => {
  try {
    const emotion = await TrackyService.getTrackyEmotion(req.user!.id);
    
    res.json({
      emotion,
      message: 'Tracky emotion retrieved successfully'
    });
  } catch (error: any) {
    console.error('Get Tracky emotion error:', error);
    res.status(500).json({ message: error.message || 'Failed to retrieve Tracky emotion' });
  }
});

export default router;

