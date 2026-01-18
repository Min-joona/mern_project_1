const express = require('express');
const router = express.Router();
const User = require('../models/User');
const { verifyToken } = require('../middleware/auth');

// Register or Login user (Sync with Firebase)
router.post('/sync', verifyToken, async (req, res) => {
    try {
        const { uid, email, name, picture } = req.user;

        let user = await User.findOne({ firebaseUid: uid });

        if (!user) {
            user = new User({
                firebaseUid: uid,
                email: email,
                displayName: name || '',
                avatarUrl: picture || ''
            });
            await user.save();
        }

        res.json(user);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get current user profile
router.get('/me', verifyToken, async (req, res) => {
    try {
        const user = await User.findOne({ firebaseUid: req.user.uid })
            .populate('favorites')
            .populate('watchlist');
        res.json(user);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
