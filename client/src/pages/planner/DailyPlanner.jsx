import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import { Bell, Plus, Pause, Square, Play, CheckSquare, Square as SquareIcon } from 'lucide-react';

export default function DailyPlanner() {
    const [tasks, setTasks] = useState([]);
    const [focusActive, setFocusActive] = useState(false);
    const [focusTime, setFocusTime] = useState(0);
    const [focusInterval, setFocusInterval] = useState(null);

    useEffect(() => {
        api.get('/tasks').then((r) => setTasks(r.data)).catch(() => { });
        return () => { if (focusInterval) clearInterval(focusInterval); };
    }, []);

    const toggleTask = async (id) => {
        const task = tasks.find((t) => t.id === id);
        if (!task) return;
        try {
            const res = await api.put(`/tasks/${id}`, { completed: !task.completed });
            setTasks((prev) => prev.map((t) => (t.id === id ? res.data : t)));
        } catch (e) { }
    };

    const startFocus = () => {
        setFocusActive(true);
        const id = setInterval(() => setFocusTime((t) => t + 1), 1000);
        setFocusInterval(id);
    };

    const stopFocus = () => {
        setFocusActive(false);
        if (focusInterval) clearInterval(focusInterval);
        setFocusInterval(null);
    };

    const formatTime = (s) => {
        const h = Math.floor(s / 3600);
        const m = Math.floor((s % 3600) / 60);
        const sec = s % 60;
        return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
    };

    const stats = [
        { label: 'Focus Time', value: formatTime(focusTime).split(':').slice(0, 2).join('h ') + 'm' },
        { label: 'Completed', value: `${tasks.filter((t) => t.completed).length} Tasks` },
        { label: 'Score', value: tasks.length ? `${Math.round((tasks.filter((t) => t.completed).length / tasks.length) * 100)}%` : '0%' },
    ];

    return (
        <div className="min-h-dvh bg-bg-dark pb-24 max-w-md mx-auto">
            <header className="flex items-center justify-between p-4 bg-bg-dark/80 backdrop-blur-md sticky top-0 z-10">
                <div className="flex items-center gap-2">
                    <BarChart size={20} className="text-primary" />
                    <h1 className="text-lg font-bold tracking-tight text-white">Kairox <span className="text-primary">Smart</span></h1>
                </div>
                <div className="flex gap-3">
                    <button className="p-2 rounded-full hover:bg-white/5 transition-colors"><Bell size={20} className="text-text-muted" /></button>
                </div>
            </header>

            <main className="px-4 pb-24 space-y-6">
                {/* Focus Session */}
                <section className="bg-bg-card rounded-xl p-5 shadow-xl border border-white/5">
                    <div className="flex justify-between items-center mb-4">
                        <span className="text-xs font-bold uppercase tracking-widest text-primary">Focus Session</span>
                        {focusActive && (
                            <span className="flex items-center gap-1 text-[10px] bg-primary/10 text-primary px-2 py-0.5 rounded-full">
                                <span className="size-1.5 rounded-full bg-primary animate-pulse" /> LIVE
                            </span>
                        )}
                    </div>
                    <div className="text-center py-2">
                        <p className="text-text-muted/60 text-sm mb-1">Deep Work Session</p>
                        <h2 className="text-5xl font-extrabold text-primary tracking-tight" style={{ textShadow: '0 0 15px rgba(61,131,189,0.6)' }}>
                            {formatTime(focusTime)}
                        </h2>
                    </div>
                    <div className="flex gap-3 mt-6">
                        {!focusActive ? (
                            <button onClick={startFocus} className="flex-1 h-11 bg-primary text-white rounded-lg font-bold flex items-center justify-center gap-2 active:scale-95 transition-transform">
                                <Play size={18} /> Start Focus
                            </button>
                        ) : (
                            <>
                                <button onClick={() => { if (focusInterval) clearInterval(focusInterval); setFocusInterval(null); }}
                                    className="flex-1 h-11 bg-primary text-white rounded-lg font-bold flex items-center justify-center gap-2 active:scale-95 transition-transform">
                                    <Pause size={18} /> Pause
                                </button>
                                <button onClick={stopFocus}
                                    className="flex-1 h-11 bg-white/5 text-text-muted rounded-lg font-bold flex items-center justify-center gap-2 active:scale-95 transition-transform">
                                    <Square size={18} /> End
                                </button>
                            </>
                        )}
                    </div>
                </section>

                {/* Stats */}
                <section className="grid grid-cols-3 gap-3">
                    {stats.map((s) => (
                        <div key={s.label} className="bg-bg-card p-3 rounded-lg border border-white/5 text-center">
                            <p className="text-[10px] uppercase font-bold text-white/40 mb-1">{s.label}</p>
                            <p className="text-sm font-bold text-white">{s.value}</p>
                        </div>
                    ))}
                </section>

                {/* Timeline & Tasks */}
                <section className="flex gap-6">
                    <div className="w-2/3">
                        <h3 className="text-sm font-bold mb-4 flex items-center gap-2 text-text-muted">Timeline</h3>
                        <div className="space-y-4 relative before:absolute before:left-[11px] before:top-2 before:bottom-0 before:w-px before:bg-white/10">
                            {tasks.map((t) => (
                                <div key={t.id} className="relative pl-8">
                                    <div className={`absolute left-0 top-1.5 size-[24px] rounded-full border-4 border-bg-dark ${t.completed ? 'bg-white/20' : 'bg-primary'}`} />
                                    {t.completed ? (
                                        <div>
                                            <p className="text-[10px] font-bold text-white/30">{t.startTime}</p>
                                            <p className="text-xs text-white/30 line-through">{t.title}</p>
                                        </div>
                                    ) : (
                                        <div className="bg-primary/20 border-l-4 border-primary p-3 rounded-r-lg">
                                            <p className="text-[10px] font-bold text-primary">{t.startTime} - {t.endTime}</p>
                                            <p className="text-xs font-bold text-white">{t.title}</p>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="w-1/3">
                        <h3 className="text-sm font-bold mb-4 flex items-center gap-2 text-text-muted">Tasks</h3>
                        <div className="space-y-3">
                            {tasks.map((t) => (
                                <button key={t.id} onClick={() => toggleTask(t.id)} className="flex items-start gap-2 text-left">
                                    <div className={`mt-0.5 size-4 rounded border flex items-center justify-center ${t.completed ? 'border-primary bg-primary' : 'border-white/20'}`}>
                                        {t.completed && <span className="text-white text-[10px] font-bold">✓</span>}
                                    </div>
                                    <p className={`text-[11px] leading-tight ${t.completed ? 'text-white/30 line-through' : 'text-white'}`}>{t.title}</p>
                                </button>
                            ))}
                        </div>
                    </div>
                </section>
            </main>

            <Link to="/app/planner/new" className="fixed bottom-24 right-6 size-14 bg-primary text-white rounded-full shadow-2xl shadow-primary/40 flex items-center justify-center active:scale-90 transition-transform z-20">
                <Plus size={24} />
            </Link>
        </div>
    );
}

function BarChart(props) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width={props.size} height={props.size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={props.className}>
            <line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" /><line x1="6" y1="20" x2="6" y2="14" />
        </svg>
    );
}
