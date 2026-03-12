import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import ProgressRing from '../../components/ProgressRing';
import { ArrowLeft, Plus, Heart, TrendingUp, Info } from 'lucide-react';

export default function SpiritualTracker() {
    const navigate = useNavigate();
    const [habits, setHabits] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [form, setForm] = useState({ name: 'Spiritual Practice', frequency: 'daily', time: 'morning', category: 'Spiritual', reminder: true });

    const fetchSpiritualHabits = useCallback(async () => {
        try {
            const res = await api.get('/habits');
            const spiritual = res.data.filter(h => h.category === 'Spiritual');
            setHabits(spiritual);
        } catch (err) {
            console.error('Failed to fetch spiritual habits:', err);
        }
    }, []);

    useEffect(() => {
        fetchSpiritualHabits();
    }, [fetchSpiritualHabits]);

    const handleCreateHabit = async () => {
        if (!form.name.trim()) return;
        try {
            await api.post('/habits', form);
            setForm({ name: 'Spiritual Practice', frequency: 'daily', time: 'morning', category: 'Spiritual', reminder: true });
            setShowForm(false);
            fetchSpiritualHabits();
        } catch (err) {
            console.error('Failed to create habit:', err);
        }
    };

    const toggleHabit = async (id) => {
        try {
            await api.post(`/habits/${id}/log`);
            fetchSpiritualHabits();
        } catch (err) {
            console.error('Failed to log habit:', err);
        }
    };

    const avgStreak = habits.length ? Math.round(habits.reduce((sum, h) => sum + (h.streak || 0), 0) / habits.length) : 0;
    const completedToday = habits.filter(h => h.completedToday).length;

    return (
        <div className="min-h-dvh bg-bg-dark pb-24">
            <header className="sticky top-0 z-20 bg-bg-dark/80 backdrop-blur-md px-4 py-4 flex items-center justify-between border-b border-white/5">
                <div className="flex items-center gap-3">
                    <button onClick={() => navigate(-1)} className="size-10 flex items-center justify-center rounded-lg hover:bg-white/5 transition-colors">
                        <ArrowLeft size={22} className="text-white" />
                    </button>
                    <div>
                        <h1 className="text-lg font-bold text-white">Spiritual Growth</h1>
                        <p className="text-xs text-text-muted/60">Mindfulness & faith practices</p>
                    </div>
                </div>
            </header>

            <main className="p-4 space-y-6 max-w-lg mx-auto">
                {/* Summary */}
                <div className="grid grid-cols-2 gap-4">
                    <div className="bg-bg-card rounded-xl p-4 border border-white/5 text-center">
                        <p className="text-text-muted/60 text-xs font-medium mb-2">Avg Streak</p>
                        <p className="text-2xl font-extrabold text-primary">{avgStreak}</p>
                        <p className="text-[10px] text-text-muted/50 mt-1">days</p>
                    </div>
                    <div className="bg-bg-card rounded-xl p-4 border border-white/5 text-center">
                        <p className="text-text-muted/60 text-xs font-medium mb-2">Today</p>
                        <p className="text-2xl font-extrabold text-emerald-500">{completedToday}/{habits.length}</p>
                        <p className="text-[10px] text-text-muted/50 mt-1">completed</p>
                    </div>
                </div>

                {/* Practices */}
                <section>
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-sm font-bold uppercase tracking-widest text-text-muted/60">My Practices</h2>
                        <button onClick={() => setShowForm(!showForm)} className="flex items-center gap-2 px-3 py-1.5 bg-primary/20 text-primary text-xs font-bold rounded-lg hover:bg-primary/30 transition-colors">
                            <Plus size={14} /> New
                        </button>
                    </div>

                    {showForm && (
                        <div className="bg-bg-card rounded-xl p-4 border border-white/5 mb-4 space-y-4">
                            <input
                                type="text"
                                placeholder="e.g., Morning Prayer, Meditation"
                                value={form.name}
                                onChange={(e) => setForm({ ...form, name: e.target.value })}
                                className="w-full bg-bg-dark border border-white/10 rounded-lg px-4 py-2 text-white placeholder:text-white/30 focus:border-primary outline-none transition-all"
                            />
                            <button onClick={handleCreateHabit} className="w-full h-10 bg-primary hover:bg-primary/90 text-white font-bold rounded-lg transition-colors">
                                Create Practice
                            </button>
                        </div>
                    )}

                    {habits.length === 0 ? (
                        <p className="text-center text-text-muted/50 text-sm py-8">No spiritual practices yet. Add one to begin!</p>
                    ) : (
                        <div className="space-y-3">
                            {habits.map((h) => (
                                <button
                                    key={h.id}
                                    onClick={() => toggleHabit(h.id)}
                                    className={`w-full p-4 rounded-xl text-left transition-all border ${h.completedToday ? 'bg-primary/20 border-primary/30' : 'bg-bg-surface border-white/5 hover:border-primary/30'}`}
                                >
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <p className="font-bold text-white text-sm">{h.name}</p>
                                            <p className="text-xs text-text-muted/60 mt-1">🔥 {h.streak} day streak</p>
                                        </div>
                                        <div className="text-right">
                                            <div className={`size-10 rounded-full flex items-center justify-center ${h.completedToday ? 'bg-emerald-500/20' : 'bg-white/5'}`}>
                                                <Heart size={18} className={h.completedToday ? 'text-emerald-500' : 'text-text-muted/50'} />
                                            </div>
                                            <p className="text-[10px] text-text-muted/50 mt-1">{h.completionRate}%</p>
                                        </div>
                                    </div>
                                </button>
                            ))}
                        </div>
                    )}
                </section>

                {/* Wisdom */}
                <div className="bg-linear-to-r from-primary/20 to-primary/10 border border-primary/30 rounded-xl p-5">
                    <div className="flex gap-3">
                        <Heart sizelinearassName="text-primary shrink-0 mt-0.5" />
                        <div>
                            <p className="text-sm font-bold text-primary mb-1">Daily Mindfulness</p>
                            <p className="text-xs text-text-muted/80">Consistency in spiritual practice builds inner peace and clarity. Even small, daily practices create profound transformation.</p>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
