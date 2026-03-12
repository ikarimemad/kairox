const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/habits', require('./routes/habits'));
app.use('/api/goals', require('./routes/goals'));
app.use('/api/tasks', require('./routes/tasks'));
app.use('/api/fitness', require('./routes/fitness'));
app.use('/api/study', require('./routes/study'));
app.use('/api/sleep', require('./routes/sleep'));
app.use('/api/users', require('./routes/users'));
app.use('/api/ai-coach', require('./routes/aiCoach'));
app.use('/api/community', require('./routes/community'));

// Health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
    console.log(`Kairox server running on port ${PORT}`);
});
