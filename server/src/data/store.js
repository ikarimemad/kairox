// In-memory data store for MVP (replace with Prisma/PostgreSQL later)
const store = {
    users: [
        {
            id: '1',
            name: 'Alexander Pierce',
            email: 'demo@kairox.pro',
            password: '$2a$10$qF5.qVF8GqK6M0y3H0Nj4ePvV1q3qL9v5f6r7s8t9u0v1w2x3y4z5',
            avatar: null,
            bio: 'High-performance life optimization enthusiast',
            level: 5,
            xp: 320,
            xpToNext: 500,
            spiritualEnabled: true,
            language: 'en',
            darkMode: true,
            notifications: true,
            selectedAreas: ['habits', 'fitness', 'programming', 'spiritual', 'sleep', 'goals'],
            onboardingCompleted: true,
            createdAt: '2024-01-12T00:00:00Z',
        },
        { id: '2', name: 'Sarah Connor', email: 'sarah@test.com', avatar: null, level: 8, xp: 850, xpToNext: 1000 },
        { id: '3', name: 'David Goggins', email: 'david@test.com', avatar: null, level: 12, xp: 1420, xpToNext: 1500 },
        { id: '4', name: 'Ahmed Ali', email: 'ahmed@test.com', avatar: null, level: 3, xp: 150, xpToNext: 300 },
        { id: '5', name: 'Fatima Z.', email: 'fatima@test.com', avatar: null, level: 6, xp: 580, xpToNext: 600 },
    ],
    habits: [
        { id: '1', userId: '1', name: 'Morning Routine', frequency: 'daily', time: 'morning', category: 'Productivity', reminder: true, streak: 12, bestStreak: 20, completionRate: 85, totalCompletions: 152, missedDays: 18, weeklyAvg: 5.2, createdAt: '2024-01-12T00:00:00Z' },
        { id: '2', userId: '1', name: 'Study JavaScript', frequency: 'daily', time: 'morning', category: 'Learning', reminder: true, streak: 5, bestStreak: 14, completionRate: 60, totalCompletions: 89, missedDays: 42, weeklyAvg: 3.1, createdAt: '2024-01-15T00:00:00Z' },
        { id: '3', userId: '1', name: 'Gym Workout', frequency: 'daily', time: 'afternoon', category: 'Health', reminder: true, streak: 3, bestStreak: 10, completionRate: 70, totalCompletions: 102, missedDays: 30, weeklyAvg: 4.0, createdAt: '2024-01-12T00:00:00Z' },
        { id: '4', userId: '1', name: 'Quran Reading', frequency: 'daily', time: 'evening', category: 'Spiritual', reminder: true, streak: 28, bestStreak: 45, completionRate: 92, totalCompletions: 180, missedDays: 8, weeklyAvg: 6.5, createdAt: '2024-01-12T00:00:00Z' },
    ],
    habitLogs: [
        { id: '1', habitId: '1', userId: '1', completed: true, date: new Date().toISOString().split('T')[0] },
        { id: '2', habitId: '3', userId: '1', completed: true, date: new Date().toISOString().split('T')[0] },
    ],
    goals: [
        { id: '1', userId: '1', name: 'Learn JavaScript', deadline: '2024-06-30', progress: 45, type: 'milestone', milestones: [{ id: '1', title: 'Complete basics', done: true }, { id: '2', title: 'Build 3 projects', done: false }, { id: '3', title: 'Pass certification', done: false }], createdAt: '2024-01-15T00:00:00Z' },
        { id: '2', userId: '1', name: 'Gain 5kg Bodyweight', deadline: '2024-08-31', progress: 30, type: 'numeric', milestones: [{ id: '1', title: '1kg gained', done: true }, { id: '2', title: '3kg gained', done: false }], createdAt: '2024-01-12T00:00:00Z' },
        { id: '3', userId: '1', name: 'Read Quran Daily', deadline: '2024-12-31', progress: 70, type: 'completion', milestones: [{ id: '1', title: '30 days streak', done: true }, { id: '2', title: '100 days streak', done: false }], createdAt: '2024-01-12T00:00:00Z' },
    ],
    tasks: [
        { id: '1', userId: '1', title: 'Morning Routine', priority: 'medium', startTime: '08:00', endTime: '08:30', category: 'Personal', completed: true, date: new Date().toISOString().split('T')[0] },
        { id: '2', userId: '1', title: 'Study JavaScript', priority: 'high', startTime: '10:00', endTime: '12:00', category: 'Study', completed: false, date: new Date().toISOString().split('T')[0] },
        { id: '3', userId: '1', title: 'Gym Workout', priority: 'medium', startTime: '17:00', endTime: '18:30', category: 'Fitness', completed: false, date: new Date().toISOString().split('T')[0] },
    ],
    workouts: [
        { id: '1', userId: '1', type: 'Upper Body', exercises: [{ name: 'Bench Press', sets: 4, reps: 10, weight: 60 }, { name: 'Rows', sets: 4, reps: 10, weight: 50 }], date: new Date().toISOString().split('T')[0], duration: 60 },
    ],
    sleepLogs: [
        { id: '1', userId: '1', sleepTime: '23:00', wakeTime: '06:45', quality: 82, date: new Date().toISOString().split('T')[0] },
    ],
    studySessions: [
        { id: '1', userId: '1', topic: 'JavaScript Async/Await', duration: 120, notes: 'Covered promises and async patterns', date: new Date().toISOString().split('T')[0] },
    ],
    chatMessages: [],
    focusSessions: [],
    communityFeed: [
        { id: '101', userId: '3', type: 'milestone', content: 'Reached Level 12!', timestamp: new Date(Date.now() - 3600000).toISOString(), likes: 14 },
        { id: '102', userId: '2', type: 'habit', content: 'Completed a 10-day streak on "Morning Run"', timestamp: new Date(Date.now() - 7200000).toISOString(), likes: 8 },
        { id: '103', userId: '5', type: 'goal', content: 'Finished goal: "Read 5 Books"', timestamp: new Date(Date.now() - 86400000).toISOString(), likes: 21 },
        { id: '104', userId: '4', type: 'habit', content: 'Logged 2 hours of Deep Work', timestamp: new Date(Date.now() - 172800000).toISOString(), likes: 5 },
    ]
};

let nextId = 1000;
const generateId = () => String(++nextId);

module.exports = { store, generateId };
