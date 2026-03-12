const express = require('express');
const auth = require('../middleware/auth');
const { store, generateId } = require('../data/store');
const router = express.Router();

const coachResponses = [
    "Great progress! Keep pushing your limits. Consistency is the key to transformation.",
    "I notice your coding sessions have been strong this week. Consider pairing them with short breaks for maximum productivity.",
    "Your sleep patterns show you're averaging 7h45m. Try going to bed 15 minutes earlier for a boost.",
    "Your habit completion rate is above 85%. You're in the top tier of performers. Keep it up!",
    "Based on your data, Wednesday is your most productive day. Schedule deep work sessions then.",
    "Your fitness streak is growing. Consider progressive overload — add 2.5kg to your lifts this week.",
    "Spiritual consistency is a superpower. Your Quran reading streak shows incredible discipline.",
    "I'd recommend focusing on one goal at a time. Your JavaScript learning has the most momentum.",
    "You've completed 6 out of 10 habits today. The remaining ones are: Study, Quran, Sleep routine, and Meditation.",
    "Your XP is growing steadily. You're 180 XP away from your next level. Keep completing daily habits!",
];

router.post('/chat', auth, (req, res) => {
    const { message } = req.body;
    const msg = {
        id: generateId(), userId: req.user.id, role: 'user', content: message,
        timestamp: new Date().toISOString(),
    };
    store.chatMessages.push(msg);

    const aiResponse = {
        id: generateId(), userId: req.user.id, role: 'assistant',
        content: coachResponses[Math.floor(Math.random() * coachResponses.length)],
        timestamp: new Date().toISOString(),
    };
    store.chatMessages.push(aiResponse);

    res.json(aiResponse);
});

router.get('/history', auth, (req, res) => {
    const messages = store.chatMessages.filter((m) => m.userId === req.user.id);
    res.json(messages);
});

module.exports = router;
