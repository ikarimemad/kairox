const express = require('express');
const auth = require('../middleware/auth');
const { store, generateId } = require('../data/store');
const router = express.Router();

router.get('/', auth, (req, res) => {
    res.json(store.sleepLogs.filter((s) => s.userId === req.user.id));
});

router.post('/', auth, (req, res) => {
    const { sleepTime, wakeTime, quality, date } = req.body;
    const log = {
        id: generateId(), userId: req.user.id, sleepTime, wakeTime,
        quality: quality || 0, date: date || new Date().toISOString().split('T')[0],
    };
    store.sleepLogs.push(log);
    res.status(201).json(log);
});

module.exports = router;
