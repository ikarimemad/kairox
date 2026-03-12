const express = require('express');
const auth = require('../middleware/auth');
const { store, generateId } = require('../data/store');
const router = express.Router();

router.get('/', auth, (req, res) => {
    res.json(store.workouts.filter((w) => w.userId === req.user.id));
});

router.post('/', auth, (req, res) => {
    const { type, exercises, duration, date } = req.body;
    const workout = {
        id: generateId(), userId: req.user.id, type, exercises: exercises || [],
        duration: duration || 0, date: date || new Date().toISOString().split('T')[0],
    };
    store.workouts.push(workout);
    res.status(201).json(workout);
});

module.exports = router;
