const express = require('express');
const auth = require('../middleware/auth');
const { store } = require('../data/store');
const router = express.Router();

// Get Community Feed
router.get('/feed', auth, (req, res) => {
    // Enrich feed with user details
    const feedWithUsers = store.communityFeed.map(item => {
        const user = store.users.find(u => u.id === item.userId);
        return {
            ...item,
            user: {
                name: user?.name || 'Unknown User',
                avatar: user?.avatar,
                level: user?.level || 1
            }
        };
    }).sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

    res.json(feedWithUsers);
});

// Get Leaderboard (Top 50 users by XP)
router.get('/leaderboard', auth, (req, res) => {
    const leaderboard = store.users
        .map(u => ({
            id: u.id,
            name: u.name,
            avatar: u.avatar,
            level: u.level,
            xp: u.xp,
            isCurrentUser: u.id === req.user.id
        }))
        .sort((a, b) => b.xp - a.xp)
        .map((u, index) => ({ ...u, rank: index + 1 }))
        .slice(0, 50);

    res.json(leaderboard);
});

module.exports = router;
