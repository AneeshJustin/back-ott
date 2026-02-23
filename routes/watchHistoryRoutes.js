import express from 'express';
import { getWatchHistory } from '../controllers/watchHistoryController.js';

const router = express.Router();

// Route to get watch history by User ID
router.get('/:userId', getWatchHistory);

export default router;
