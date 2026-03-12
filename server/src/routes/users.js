const express = require('express');
const auth = require('../middleware/auth');
const { store } = require('../data/store');
const router = express.Router();

router.get('/me', auth, (req, res) => {
    const user = store.users.find((u) => u.id === req.user.id);
    if (!user) return res.status(404).json({ error: 'User not found' });
    const { password, ...userWithoutPassword } = user;
    res.json(userWithoutPassword);
});

router.put('/me', auth, (req, res) => {
    const idx = store.users.findIndex((u) => u.id === req.user.id);
    if (idx === -1) return res.status(404).json({ error: 'User not found' });
    const { password, id, ...updates } = req.body;
    store.users[idx] = { ...store.users[idx], ...updates };
    const { password: _, ...userWithoutPassword } = store.users[idx];
    res.json(userWithoutPassword);
});

router.put('/onboarding', auth, (req, res) => {
    const idx = store.users.findIndex((u) => u.id === req.user.id);
    if (idx === -1) return res.status(404).json({ error: 'User not found' });
    const { selectedAreas, onboardingCompleted } = req.body;
    if (selectedAreas) store.users[idx].selectedAreas = selectedAreas;
    if (onboardingCompleted !== undefined) store.users[idx].onboardingCompleted = onboardingCompleted;
    const { password: _, ...userWithoutPassword } = store.users[idx];
    res.json(userWithoutPassword);
});

module.exports = router;
