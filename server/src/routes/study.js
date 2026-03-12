const express = require('express');
const auth = require('../middleware/auth');
const { store, generateId } = require('../data/store');
const router = express.Router();

router.get('/', auth, (req, res) => {
    res.json(store.studySessions.filter((s) => s.userId === req.user.id));
});

router.post('/', auth, (req, res) => {
    const { topic, duration, notes, date } = req.body;
    const session = {
        id: generateId(), userId: req.user.id, topic, duration: duration || 0,
        notes: notes || '', date: date || new Date().toISOString().split('T')[0],
    };
    store.studySessions.push(session);
    res.status(201).json(session);
});

module.exports = router;
