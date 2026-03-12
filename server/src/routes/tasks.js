const express = require('express');
const auth = require('../middleware/auth');
const { store, generateId } = require('../data/store');
const router = express.Router();

router.get('/', auth, (req, res) => {
    res.json(store.tasks.filter((t) => t.userId === req.user.id));
});

router.post('/', auth, (req, res) => {
    const { title, priority, startTime, endTime, category, date } = req.body;
    const task = {
        id: generateId(), userId: req.user.id, title, priority: priority || 'medium',
        startTime, endTime, category: category || 'General', completed: false,
        date: date || new Date().toISOString().split('T')[0],
    };
    store.tasks.push(task);
    res.status(201).json(task);
});

router.put('/:id', auth, (req, res) => {
    const idx = store.tasks.findIndex((t) => t.id === req.params.id && t.userId === req.user.id);
    if (idx === -1) return res.status(404).json({ error: 'Task not found' });
    store.tasks[idx] = { ...store.tasks[idx], ...req.body };
    res.json(store.tasks[idx]);
});

router.delete('/:id', auth, (req, res) => {
    const idx = store.tasks.findIndex((t) => t.id === req.params.id && t.userId === req.user.id);
    if (idx === -1) return res.status(404).json({ error: 'Task not found' });
    store.tasks.splice(idx, 1);
    res.json({ message: 'Task deleted' });
});

module.exports = router;
