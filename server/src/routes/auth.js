const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { store, generateId } = require('../data/store');

const router = express.Router();

// Register
router.post('/register', async (req, res) => {
    try {
        const { name, email, password, language, spiritualEnabled } = req.body;
        const existing = store.users.find((u) => u.email === email);
        if (existing) return res.status(400).json({ error: 'Email already registered' });

        const hashedPassword = await bcrypt.hash(password, 10);
        const user = {
            id: generateId(),
            name,
            email,
            password: hashedPassword,
            avatar: null,
            bio: '',
            level: 1,
            xp: 0,
            xpToNext: 100,
            spiritualEnabled: spiritualEnabled || false,
            language: language || 'en',
            selectedAreas: [],
            onboardingCompleted: false,
            createdAt: new Date().toISOString(),
        };
        store.users.push(user);

        const token = jwt.sign({ id: user.id, email: user.email }, process.env.JWT_SECRET || 'kairox_jwt_secret', { expiresIn: '7d' });
        const { password: _, ...userWithoutPassword } = user;
        res.status(201).json({ token, user: userWithoutPassword });
    } catch (error) {
        res.status(500).json({ error: 'Registration failed' });
    }
});

// Login
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = store.users.find((u) => u.email === email);
        if (!user) return res.status(400).json({ error: 'Invalid credentials' });

        // For demo user, accept 'demo123'
        let isMatch = false;
        if (email === 'demo@kairox.pro' && password === 'demo123') {
            isMatch = true;
        } else {
            isMatch = await bcrypt.compare(password, user.password);
        }
        if (!isMatch) return res.status(400).json({ error: 'Invalid credentials' });

        const token = jwt.sign({ id: user.id, email: user.email }, process.env.JWT_SECRET || 'kairox_jwt_secret', { expiresIn: '7d' });
        const { password: _, ...userWithoutPassword } = user;
        res.json({ token, user: userWithoutPassword });
    } catch (error) {
        res.status(500).json({ error: 'Login failed' });
    }
});

// Forgot password
router.post('/forgot-password', (req, res) => {
    const { email } = req.body;
    const user = store.users.find((u) => u.email === email);
    if (!user) return res.status(404).json({ error: 'Email not found' });
    res.json({ message: 'Reset instructions sent to your email' });
});

module.exports = router;
