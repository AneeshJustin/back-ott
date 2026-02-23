import Watchlist from '../models/WatchList.js';

// Get watchlist for a specific user
const getWatchlist = async (req, res) => {
    try {
        const { userId } = req.params;

        // Find movies in user's watchlist and populate movie/user details
        const watchlist = await Watchlist.find({ userId })
            .populate('userId', 'name email') // Only get essential user fields
            .populate('movieId'); // Get all movie details

        res.status(200).json({ success: true, watchlist });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Error fetching watchlist', error: error.message });
    }
};

export { getWatchlist };
