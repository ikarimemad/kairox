const express = require('express');
const auth = require('../middleware/auth');
const { store, generateId } = require('../data/store');
const router = express.Router();

router.get('/', auth, (req, res) => {
    res.json(store.goals.filter((g) => g.userId === req.user.id));
});

router.get('/:id', auth, (req, res) => {
    const goal = store.goals.find((g) => g.id === req.params.id && g.userId === req.user.id);
    if (!goal) return res.status(404).json({ error: 'Goal not found' });
    res.json(goal);
});

router.post('/', auth, (req, res) => {
    const { name, deadline, type, milestones } = req.body;
    const goal = {
        id: generateId(), userId: req.user.id, name, deadline, progress: 0,
        type: type || 'milestone',
        milestones: (milestones || []).map((m, i) => ({ id: generateId(), title: m.title || m, done: false })),
        createdAt: new Date().toISOString(),
    };
    store.goals.push(goal);
    res.status(201).json(goal);
});

router.put('/:id', auth, (req, res) => {
    const idx = store.goals.findIndex((g) => g.id === req.params.id && g.userId === req.user.id);
    if (idx === -1) return res.status(404).json({ error: 'Goal not found' });
    store.goals[idx] = { ...store.goals[idx], ...req.body };
    res.json(store.goals[idx]);
});

router.delete('/:id', auth, (req, res) => {
    const idx = store.goals.findIndex((g) => g.id === req.params.id && g.userId === req.user.id);
    if (idx === -1) return res.status(404).json({ error: 'Goal not found' });
    store.goals.splice(idx, 1);
    res.json({ message: 'Goal deleted' });
});

module.exports = router;
