import WatchHistory from '../models/WatchHistory.js';

// Get watch history for a specific user
const getWatchHistory = async (req, res) => {
    try {
        const { userId } = req.params;

        // Find movies in user's watch history and populate movie/user details
        const history = await WatchHistory.find({ userId })
            .populate('userId', 'name email') // Get user reference details
            .populate('movieId') // Get full movie details
            .sort({ watchedAt: -1 }); // Show most recent first

        res.status(200).json({ success: true, history });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Error fetching watch history', error: error.message });
    }
};

export { getWatchHistory };
