import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../../services/api';
import ProgressRing from '../../components/ProgressRing';
import { ArrowLeft, BarChart3, CheckCircle2, Circle, Plus } from 'lucide-react';

export default function HabitList() {
    const navigate = useNavigate();
    const [habits, setHabits] = useState([]);
    const [filter, setFilter] = useState('all');

    useEffect(() => {
        api.get('/habits').then((r) => setHabits(r.data)).catch(() => { });
    }, []);

    const toggleHabit = async (id) => {
        try {
            await api.post(`/habits/${id}/log`);
            const res = await api.get('/habits');
            setHabits(res.data);
        } catch (e) { }
    };

    const completedCount = habits.filter((h) => h.completedToday).length;
    const pct = habits.length ? Math.round((completedCount / habits.length) * 100) : 0;
    const filters = ['All', 'Daily', 'Weekly', 'Completed'];

    return (
        <div className="min-h-dvh bg-bg-dark pb-24">
            <nav className="sticky top-0 z-30 flex items-center bg-bg-dark p-4 justify-between border-b border-white/5">
                <button onClick={() => navigate(-1)} className="size-10 flex items-center justify-center rounded-lg hover:bg-white/5 transition-colors">
                    <ArrowLeft size={22} className="text-white" />
                </button>
                <h2 className="text-white text-lg font-bold flex-1 text-center">My Habits</h2>
                <Link to="/app/habits/analytics" className="size-10 flex items-center justify-center rounded-lg hover:bg-white/5 transition-colors">
                    <BarChart3 size={22} className="text-white" />
                </Link>
            </nav>

            <main className="pb-24">
                {/* Summary */}
                <div className="p-4">
                    <div className="relative overflow-hidden flex items-center justify-between rounded-xl p-6 shadow-lg bg-bg-surface border border-white/5">
                        <div className="flex flex-col gap-1 z-10">
                            <p className="text-text-muted/60 text-sm font-medium">Daily Progress</p>
                            <p className="text-white text-2xl font-extrabold">{completedCount} / {habits.length}</p>
                            <p className="text-text-muted text-sm">habits completed today</p>
                            <Link to="/app/habits/analytics" className="mt-4 inline-flex items-center h-9 px-4 bg-primary text-white text-sm font-semibold rounded-lg hover:bg-primary/90 transition-colors">
                                View Stats
                            </Link>
                        </div>
                        <ProgressRing size={96} progress={pct} strokeWidth={8}>
                            <span className="text-lg font-bold text-white">{pct}%</span>
                        </ProgressRing>
                        <div className="absolute -right-4 -bottom-4 size-24 bg-primary/5 rounded-full blur-3xl" />
                    </div>
                </div>

                {/* Filters */}
                <div className="flex gap-3 px-4 py-2 overflow-x-auto no-scrollbar">
                    {filters.map((f) => (
                        <button
                            key={f}
                            onClick={() => setFilter(f.toLowerCase())}
                            className={`flex h-9 shrink-0 items-center px-5 rounded-full text-sm font-semibold transition-colors ${filter === f.toLowerCase() ? 'bg-primary text-white shadow-sm' : 'bg-white/5 text-text-muted border border-white/5'
                                }`}
                        >
                            {f}
                        </button>
                    ))}
                </div>

                {/* Habit Cards */}
                <div className="px-4 py-4 flex flex-col gap-4">
                    {habits.map((h) => (
                        <Link
                            key={h.id}
                            to={`/app/habits/${h.id}`}
                            className={`flex flex-col gap-3 p-4 rounded-xl shadow-sm relative overflow-hidden ${h.completedToday ? 'bg-primary/20 border border-primary/30' : 'bg-bg-surface border border-white/5'
                                }`}
                        >
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <button
                                        onClick={(e) => { e.preventDefault(); toggleHabit(h.id); }}
                                        className={`flex size-10 items-center justify-center rounded-full ${h.completedToday ? 'bg-primary text-white' : 'border-2 border-white/20 text-white/20'}`}
                                    >
                                        {h.completedToday ? <CheckCircle2 size={20} /> : <Circle size={20} />}
                                    </button>
                                    <div>
                                        <h4 className="text-white font-bold text-base">{h.name}</h4>
                                        <span className="text-xs text-text-muted/60">🔥 {h.streak} Day Streak</span>
                                    </div>
                                </div>
                                <ProgressRing size={40} progress={(h.weeklyAvg / 7) * 100} strokeWidth={3} color={h.completedToday ? 'text-primary' : 'text-primary'}>
                                    <span className="text-[9px] font-bold text-text-muted">{Math.round(h.weeklyAvg)}/7</span>
                                </ProgressRing>
                            </div>
                        </Link>
                    ))}
                </div>
            </main>

            <Link to="/app/habits/new" className="fixed bottom-24 right-6 size-14 rounded-full bg-primary text-white shadow-xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all z-40">
                <Plus size={28} />
            </Link>
        </div>
    );
}
