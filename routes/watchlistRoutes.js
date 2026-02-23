import express from 'express';
import { getWatchlist } from '../controllers/watchlistController.js';

const router = express.Router();

// Route to get watchlist by User ID
router.get('/:userId', getWatchlist);

export default router;
