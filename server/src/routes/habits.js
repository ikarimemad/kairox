const express = require('express');
const auth = require('../middleware/auth');
const { store, generateId } = require('../data/store');
const router = express.Router();

router.get('/', auth, (req, res) => {
    const habits = store.habits.filter((h) => h.userId === req.user.id);
    const today = new Date().toISOString().split('T')[0];
    const todayLogs = store.habitLogs.filter((l) => l.userId === req.user.id && l.date === today);
    const habitsWithStatus = habits.map((h) => ({
        ...h,
        completedToday: todayLogs.some((l) => l.habitId === h.id && l.completed),
    }));
    res.json(habitsWithStatus);
});

router.get('/:id', auth, (req, res) => {
    const habit = store.habits.find((h) => h.id === req.params.id && h.userId === req.user.id);
    if (!habit) return res.status(404).json({ error: 'Habit not found' });
    const logs = store.habitLogs.filter((l) => l.habitId === habit.id);
    res.json({ ...habit, logs });
});

router.post('/', auth, (req, res) => {
    const { name, frequency, time, category, reminder } = req.body;
    const habit = {
        id: generateId(), userId: req.user.id, name, frequency: frequency || 'daily',
        time: time || 'morning', category: category || 'General', reminder: reminder ?? true,
        streak: 0, bestStreak: 0, completionRate: 0, totalCompletions: 0, missedDays: 0, weeklyAvg: 0,
        createdAt: new Date().toISOString(),
    };
    store.habits.push(habit);
    res.status(201).json(habit);
});

router.post('/:id/log', auth, (req, res) => {
    const habit = store.habits.find((h) => h.id === req.params.id && h.userId === req.user.id);
    if (!habit) return res.status(404).json({ error: 'Habit not found' });
    const today = new Date().toISOString().split('T')[0];
    const existingLog = store.habitLogs.find((l) => l.habitId === habit.id && l.date === today);
    if (existingLog) {
        existingLog.completed = !existingLog.completed;
        if (existingLog.completed) { habit.streak++; habit.totalCompletions++; }
        else { habit.streak = Math.max(0, habit.streak - 1); habit.totalCompletions = Math.max(0, habit.totalCompletions - 1); }
        return res.json(existingLog);
    }
    const log = { id: generateId(), habitId: habit.id, userId: req.user.id, completed: true, date: today };
    store.habitLogs.push(log);
    habit.streak++;
    habit.totalCompletions++;
    res.status(201).json(log);
});

router.put('/:id', auth, (req, res) => {
    const idx = store.habits.findIndex((h) => h.id === req.params.id && h.userId === req.user.id);
    if (idx === -1) return res.status(404).json({ error: 'Habit not found' });
    store.habits[idx] = { ...store.habits[idx], ...req.body };
    res.json(store.habits[idx]);
});

router.delete('/:id', auth, (req, res) => {
    const idx = store.habits.findIndex((h) => h.id === req.params.id && h.userId === req.user.id);
    if (idx === -1) return res.status(404).json({ error: 'Habit not found' });
    store.habits.splice(idx, 1);
    res.json({ message: 'Habit deleted' });
});

module.exports = router;
