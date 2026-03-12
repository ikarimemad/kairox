import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../services/api';
import ProgressRing from '../../components/ProgressRing';
import { ArrowLeft, Edit, CheckCircle2, Settings, Trash2 } from 'lucide-react';

export default function HabitDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [habit, setHabit] = useState(null);

    useEffect(() => {
        api.get(`/habits/${id}`).then((r) => setHabit(r.data)).catch(() => navigate('/app/habits'));
    }, [id]);

    if (!habit) return <div className="min-h-dvh bg-bg-dark flex items-center justify-center"><div className="animate-pulse text-primary">Loading...</div></div>;

    const heatmapData = Array.from({ length: 63 }, () => Math.random());
    const weeklyData = [90, 70, 40, 95, 80, 30, 25];
    const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

    return (
        <div className="min-h-dvh bg-bg-dark pb-24">
            <header className="sticky top-0 z-10 bg-bg-dark/80 backdrop-blur-md px-4 pt-6 pb-4 border-b border-primary/10">
                <div className="flex items-center justify-between mb-4">
                    <button onClick={() => navigate(-1)} className="size-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center"><ArrowLeft size={22} /></button>
                    <h1 className="text-white font-bold text-lg">Habit Details</h1>
                    <button className="size-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center"><Edit size={22} /></button>
                </div>
                <div className="flex items-center gap-2">
                    <h2 className="text-2xl font-extrabold text-white">{habit.name}</h2>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-primary/20 text-primary border border-primary/30">{habit.category}</span>
                </div>
                <p className="text-sm text-text-muted/60 mt-1">{habit.frequency} • {habit.time}</p>
            </header>

            <main className="px-4 py-6 space-y-6">
                {/* Overview */}
                <section className="bg-primary/5 rounded-lg p-6 border border-primary/10">
                    <div className="flex items-center justify-between gap-6">
                        <ProgressRing size={128} progress={(habit.streak / (habit.bestStreak || 1)) * 100} strokeWidth={8}>
                            <div className="flex flex-col items-center">
                                <span className="text-3xl font-bold text-white">{habit.streak}</span>
                                <span className="text-[10px] uppercase font-bold tracking-tighter text-text-muted">Day Streak</span>
                            </div>
                        </ProgressRing>
                        <div className="flex-1 space-y-4">
                            <div>
                                <p className="text-xs font-semibold text-text-muted/60 uppercase tracking-wider">Best Streak</p>
                                <p className="text-xl font-bold text-white">{habit.bestStreak} days</p>
                            </div>
                            <div className="h-px bg-primary/10" />
                            <div>
                                <p className="text-xs font-semibold text-text-muted/60 uppercase tracking-wider">Completion Rate</p>
                                <p className="text-xl font-bold text-white">{habit.completionRate}%</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Activity Grid */}
                <section className="space-y-3">
                    <h3 className="text-sm font-bold uppercase tracking-widest text-text-muted/80 px-1">Activity Grid</h3>
                    <div className="bg-primary/5 rounded-lg p-4 border border-primary/10 overflow-x-auto no-scrollbar">
                        <div className="grid grid-rows-7 grid-flow-col gap-1.5 w-max">
                            {heatmapData.map((v, i) => (
                                <div key={i} className="size-3 rounded-sm" style={{ backgroundColor: `rgba(61, 131, 189, ${Math.max(0.1, v)})` }} />
                            ))}
                        </div>
                    </div>
                </section>

                {/* Weekly Heatmap */}
                <section className="space-y-3">
                    <h3 className="text-sm font-bold uppercase tracking-widest text-text-muted/80 px-1">Weekly Heatmap</h3>
                    <div className="bg-primary/5 rounded-lg p-4 border border-primary/10">
                        <div className="flex justify-between items-end h-24 gap-3">
                            {weeklyData.map((h, i) => (
                                <div key={i} className="flex-1 flex flex-col items-center gap-2">
                                    <div className={`w-full rounded-t-sm ${h > 50 ? 'bg-primary' : 'bg-primary/40'}`} style={{ height: `${h}%` }} />
                                    <span className="text-[10px] font-bold text-text-muted">{days[i]}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Stats Grid */}
                <section className="grid grid-cols-2 gap-4">
                    {[
                        { label: 'Total Completions', value: habit.totalCompletions },
                        { label: 'Missed Days', value: habit.missedDays },
                        { label: 'Longest Streak', value: habit.bestStreak },
                        { label: 'Weekly Avg', value: habit.weeklyAvg },
                    ].map((s) => (
                        <div key={s.label} className="bg-primary/5 rounded-lg p-4 border border-primary/10">
                            <p className="text-[10px] font-bold text-text-muted/60 uppercase tracking-wider mb-1">{s.label}</p>
                            <p className="text-2xl font-bold text-white">{s.value}</p>
                        </div>
                    ))}
                </section>

                {/* Actions */}
                <section className="flex flex-col gap-3 pb-8">
                    <button onClick={async () => { await api.post(`/habits/${id}/log`); const r = await api.get(`/habits/${id}`); setHabit(r.data); }}
                        className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-lg shadow-lg flex items-center justify-center gap-2 transition-all">
                        <CheckCircle2 size={20} /> Mark as Completed
                    </button>
                    <div className="grid grid-cols-2 gap-3">
                        <button className="bg-primary/10 text-white font-bold py-3 rounded-lg flex items-center justify-center gap-2 border border-primary/20">
                            <Settings size={18} /> Edit Habit
                        </button>
                        <button onClick={async () => { await api.delete(`/habits/${id}`); navigate('/app/habits'); }}
                            className="bg-red-500/10 text-red-500 font-bold py-3 rounded-lg flex items-center justify-center gap-2 border border-red-500/20">
                            <Trash2 size={18} /> Delete
                        </button>
                    </div>
                </section>
            </main>
        </div>
    );
}
