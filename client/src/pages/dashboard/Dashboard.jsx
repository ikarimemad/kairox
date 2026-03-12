import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useTranslation } from '../../hooks/useTranslation';
import api from '../../services/api';
import ProgressRing from '../../components/ProgressRing';
import { Bell, CheckCircle2, ListTodo, Dumbbell, BookOpen, Moon, Code, Play, Zap, Target } from 'lucide-react';

export default function Dashboard() {
    const { user } = useAuth();
    const { t } = useTranslation();
    const [habits, setHabits] = useState([]);
    const [goals, setGoals] = useState([]);
    const [tasks, setTasks] = useState([]);
    const [fitness, setFitness] = useState([]);
    const [study, setStudy] = useState([]);
    const [sleep, setSleep] = useState([]);
    const [showQuickActions, setShowQuickActions] = useState(false);

    useEffect(() => {
        api.get('/habits').then((r) => setHabits(r.data)).catch(() => { });
        api.get('/goals').then((r) => setGoals(r.data)).catch(() => { });
        api.get('/tasks').then((r) => setTasks(r.data)).catch(() => { });
        api.get('/fitness').then((r) => setFitness(r.data)).catch(() => { });
        api.get('/study').then((r) => setStudy(r.data)).catch(() => { });
        api.get('/sleep').then((r) => setSleep(r.data)).catch(() => { });
    }, []);

    const quickActions = [
        { icon: CheckCircle2, label: 'Log Habit', link: '/app/habits' },
        { icon: ListTodo, label: 'Add Task', link: '/app/planner/new' },
        { icon: Dumbbell, label: 'Workout', link: '/app/trackers/fitness' },
        { icon: BookOpen, label: 'Study', link: '/app/trackers/programming' },
        { icon: Moon, label: 'Sleep', link: '/app/trackers' },
    ];

    // Stats calculations for empty states
    const studyHours = Math.round(study.reduce((acc, curr) => acc + (curr.duration || 0), 0) / 60);
    const studyChart = study.length > 0 ? [33, 66, 100, 50, 80, 25, 0] : [0, 0, 0, 0, 0, 0, 0];
    
    const lastWorkout = fitness.length > 0 ? fitness[fitness.length - 1].type : 'None';
    const fitnessStreak = fitness.length > 0 ? 1 : 0;
    
    const lastSleep = sleep.length > 0 ? sleep[sleep.length - 1] : null;

    return (
        <div className="min-h-dvh bg-bg-dark pb-24">
            {/* Header */}
            <header className="sticky top-0 z-20 bg-bg-dark/80 backdrop-blur-md px-4 py-4 flex items-center justify-between border-b border-white/5">
                <div className="flex items-center gap-3">
                    <div className="size-10 bg-primary rounded-lg flex items-center justify-center shadow-lg shadow-primary/20">
                        <Zap className="text-white" size={22} />
                    </div>
                    <div>
                        <p className="text-xs text-text-muted font-medium opacity-70">{t('dash.greeting')}</p>
                        <h1 className="text-lg font-bold leading-tight text-white">{user?.name || 'User'}</h1>
                    </div>
                </div>
                <div className="flex items-center gap-3">
                    <button className="size-10 rounded-full border border-white/10 flex items-center justify-center text-text-muted">
                        <Bell size={20} />
                    </button>
                    <div className="size-10 rounded-full bg-primary/30 border-2 border-primary/40 flex items-center justify-center text-white font-bold text-sm">
                        {(user?.name || 'U')[0]}
                    </div>
                </div>
            </header>

            <main className="p-4 space-y-6 max-w-lg mx-auto">
                {/* XP & Level */}
                <section className="bg-bg-card rounded-xl p-5 border border-white/5 shadow-sm">
                    <div className="flex justify-between items-end mb-3">
                        <div className="flex items-center gap-2">
                            <span className="px-2 py-1 bg-primary text-white text-[10px] font-bold rounded uppercase tracking-wider">{t('dash.level')} {user?.level || 1}</span>
                            <h2 className="text-sm font-semibold">Evolution Rank</h2>
                        </div>
                        <p className="text-xs text-text-muted"><span className="text-primary font-bold">{user?.xp || 0}</span> / {user?.xpToNext || 100} {t('dash.xp')}</p>
                    </div>
                    <div className="h-3 w-full bg-white/5 rounded-full overflow-hidden">
                        <div className="h-full bg-primary rounded-full transition-all" style={{ width: `${((user?.xp || 0) / (user?.xpToNext || 100)) * 100}%` }} />
                    </div>
                    <p className="mt-3 text-[11px] text-text-muted italic opacity-60">{(user?.xpToNext || 100) - (user?.xp || 0)} XP until next level</p>
                </section>

                {/* Quick Actions */}
                <section className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
                    {quickActions.map(({ icon: Icon, label, link }) => (
                        <Link key={label} to={link} className="flex-shrink-0 flex flex-col items-center gap-2">
                            <div className="size-14 rounded-2xl bg-primary/20 border border-primary/30 flex items-center justify-center text-primary hover:bg-primary/30 transition-colors">
                                <Icon size={22} />
                            </div>
                            <span className="text-[10px] font-medium text-text-muted">{label}</span>
                        </Link>
                    ))}
                </section>

                {/* Daily Habits */}
                <section>
                    <h3 className="text-sm font-bold uppercase tracking-widest text-text-muted/60 mb-4 px-1">{t('dash.habits')}</h3>
                    {habits.length === 0 ? (
                        <div className="bg-bg-card p-6 rounded-xl border border-white/5 text-center border-dashed">
                            <Target size={24} className="text-primary/50 mx-auto mb-2" />
                            <h4 className="text-white text-sm font-semibold mb-1">No Habits Yet</h4>
                            <p className="text-xs text-text-muted mb-4">Start building your daily routine.</p>
                            <Link to="/app/habits/new" className="px-4 py-2 bg-primary hover:bg-primary/90 text-white text-xs font-bold rounded-lg transition-colors inline-block text-center">Create Habit</Link>
                        </div>
                    ) : (
                        <div className="grid grid-cols-4 gap-2">
                            {habits.slice(0, 4).map((h) => (
                                <div key={h.id} className="bg-bg-card rounded-xl p-3 flex flex-col items-center border border-white/5">
                                    <ProgressRing size={48} progress={h.completedToday ? 100 : Math.min(h.completionRate, 95)} strokeWidth={3} color={h.completedToday ? 'text-emerald-500' : 'text-primary'}>
                                        {h.completedToday ? (
                                            <CheckCircle2 size={14} className="text-emerald-500" />
                                        ) : (
                                            <span className="text-[10px] font-bold">{h.completionRate}%</span>
                                        )}
                                    </ProgressRing>
                                    <span className="text-[9px] mt-2 text-center text-text-muted font-medium leading-tight truncate w-full">{h.name.split(' ')[0]}</span>
                                </div>
                            ))}
                        </div>
                    )}
                </section>

                {/* Today's Schedule */}
                <section className="bg-bg-card rounded-xl border border-white/5 overflow-hidden shadow-sm">
                    <div className="p-4 border-b border-white/5 flex justify-between items-center bg-white/[0.02]">
                        <h3 className="font-bold flex items-center gap-2 text-white">
                            <Zap size={18} className="text-primary" /> {t('dash.today')}
                        </h3>
                        <Link to="/app/planner" className="text-xs text-primary font-bold hover:underline">View Planner</Link>
                    </div>
                    {tasks.length === 0 ? (
                        <div className="p-8 text-center bg-bg-card/50">
                            <ListTodo size={28} className="text-text-muted/30 mx-auto mb-3" />
                            <p className="text-sm font-medium text-white mb-1">Your schedule is clear</p>
                            <p className="text-xs text-text-muted mb-4">Add tasks to plan your day.</p>
                            <Link to="/app/planner/new" className="px-5 py-2 bg-white/5 hover:bg-white/10 text-white text-xs font-bold rounded-lg transition-colors inline-block border border-white/10">Add Task</Link>
                        </div>
                    ) : (
                        <div className="divide-y divide-white/5">
                            {tasks.map((t) => (
                                <div key={t.id} className={`px-4 py-3 flex items-center gap-4 ${t.completed ? 'opacity-50 line-through' : ''} ${!t.completed && t.priority === 'high' ? 'bg-primary/5' : ''}`}>
                                    <span className={`text-xs font-mono w-12 shrink-0 ${!t.completed && t.priority === 'high' ? 'text-primary' : 'text-text-muted'}`}>{t.startTime}</span>
                                    <div className={`h-2 w-2 rounded-full ${t.completed ? 'bg-white/30' : t.priority === 'high' ? 'bg-primary animate-pulse' : 'bg-white/20'}`} />
                                    <p className={`text-sm ${t.completed ? 'font-medium' : 'font-bold text-white'}`}>{t.title}</p>
                                    {!t.completed && t.priority === 'high' && <Play size={16} className="ml-auto text-primary" />}
                                </div>
                            ))}
                        </div>
                    )}
                </section>

                {/* Active Goals */}
                <section>
                    <h3 className="text-sm font-bold uppercase tracking-widest text-text-muted/60 mb-4 px-1">{t('dash.goals')}</h3>
                    {goals.length === 0 ? (
                        <div className="bg-bg-card p-6 rounded-xl border border-white/5 text-center border-dashed">
                            <Target size={24} className="text-text-muted/30 mx-auto mb-2" />
                            <p className="text-sm font-medium text-white mb-1">No Active Goals</p>
                            <p className="text-xs text-text-muted mb-4">Set a new objective to track your progress.</p>
                            <Link to="/app/goals/new" className="text-xs font-bold text-white px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 transition-colors inline-block">Set Goal</Link>
                        </div>
                    ) : (
                        <div className="space-y-3">
                            {goals.map((g) => (
                                <Link key={g.id} to={`/app/goals/${g.id}`} className="bg-bg-card p-4 rounded-xl border border-white/5 block hover:border-primary/30 transition-colors">
                                    <div className="flex justify-between items-center mb-2">
                                        <span className="text-sm font-semibold text-white">{g.name}</span>
                                        <span className={`text-xs font-bold ${g.progress >= 70 ? 'text-emerald-500' : 'text-primary'}`}>{g.progress}%</span>
                                    </div>
                                    <div className="h-1.5 w-full bg-white/5 rounded-full">
                                        <div className={`h-full rounded-full ${g.progress >= 70 ? 'bg-emerald-500' : 'bg-primary'}`} style={{ width: `${g.progress}%` }} />
                                    </div>
                                </Link>
                            ))}
                        </div>
                    )}
                </section>

                {/* Tracking Stats Grid */}
                <section className="grid grid-cols-2 gap-4">
                    <div className="bg-bg-card p-4 rounded-xl border border-white/5 col-span-2">
                        <div className="flex justify-between items-center mb-4">
                            <div>
                                <p className="text-[10px] text-text-muted uppercase font-bold tracking-tight">Coding Focus</p>
                                <h4 className="text-lg font-extrabold text-primary">{studyHours} hours <span className="text-xs font-normal text-text-muted/60">this week</span></h4>
                            </div>
                            <Code size={20} className="text-primary/50" />
                        </div>
                        <div className="flex items-end gap-1.5 h-12">
                            {studyChart.map((h, i) => (
                                <div key={i} className={`w-full rounded-t-sm ${h > 0 ? (i === 2 || i === 4 ? 'bg-primary' : 'bg-white/10') : 'bg-white/5'}`} style={{ height: h > 0 ? `${h}%` : '4px' }} />
                            ))}
                        </div>
                    </div>

                    <div className="bg-bg-card p-4 rounded-xl border border-white/5 flex flex-col justify-between min-h-[100px]">
                        <div>
                            <Zap size={18} className="text-primary mb-2" />
                            <p className="text-[10px] text-text-muted uppercase font-bold mb-1">Fitness</p>
                        </div>
                        <div>
                            <p className="text-xs font-medium mb-1 truncate text-white/80">{lastWorkout}</p>
                            <div className="flex items-center gap-1">
                                <p className="text-lg font-extrabold text-white">{fitnessStreak}</p>
                                <p className="text-[10px] text-text-muted font-bold uppercase">Days Streak</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-bg-card p-4 rounded-xl border border-white/5 flex flex-col justify-between min-h-[100px]">
                        <div>
                            <Moon size={18} className="text-indigo-400 mb-2" />
                            <p className="text-[10px] text-text-muted uppercase font-bold mb-1">Sleep Quality</p>
                        </div>
                        <div>
                            <p className="text-lg font-extrabold text-white leading-none mb-1">
                                {lastSleep ? '7h 45m' : '0h 0m'} 
                            </p>
                            <span className="text-[10px] font-bold text-indigo-400 text-text-muted/50">
                                Score: {lastSleep ? lastSleep.quality : '0'}
                            </span>
                        </div>
                    </div>
                </section>
            </main>

            {/* FAB */}
            <button
                onClick={() => setShowQuickActions(true)}
                className="fixed bottom-24 right-6 size-14 bg-primary text-white rounded-full shadow-xl shadow-primary/30 flex items-center justify-center hover:scale-110 active:scale-95 transition-all z-40"
            >
                <span className="text-3xl leading-none">+</span>
            </button>

            {/* Quick Actions Modal */}
            {showQuickActions && (
                <div className="fixed inset-0 z-50 flex items-end justify-center" style={{ backdropFilter: 'blur(4px)', backgroundColor: 'rgba(0,0,0,0.6)' }} onClick={() => setShowQuickActions(false)}>
                    <div className="w-full max-w-md bg-bg-dark rounded-t-[2.5rem] p-6 pb-12 shadow-2xl border-t border-white/10" onClick={(e) => e.stopPropagation()}>
                        <div className="flex justify-center mb-6">
                            <div className="w-12 h-1.5 bg-white/10 rounded-full" />
                        </div>
                        <div className="flex justify-between items-start mb-8">
                            <div>
                                <h2 className="text-2xl font-semibold text-white tracking-tight">Quick Actions</h2>
                                <p className="text-sm text-text-muted/70 mt-1">Log your progress instantly</p>
                            </div>
                            <button onClick={() => setShowQuickActions(false)} className="p-2 bg-white/5 rounded-full hover:bg-white/10 transition-colors text-white">✕</button>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            {[
                                { icon: CheckCircle2, label: 'Mark Habit', link: '/app/habits' },
                                { icon: Dumbbell, label: 'Log Workout', link: '/app/trackers/fitness' },
                                { icon: Moon, label: 'Log Sleep', link: '/app/trackers' },
                                { icon: Play, label: 'Focus Timer', link: '/app/planner/focus' },
                            ].map(({ icon: Icon, label, link }) => (
                                <Link key={label} to={link} onClick={() => setShowQuickActions(false)}
                                    className="flex flex-col items-center justify-center p-6 bg-bg-card rounded-3xl border border-white/5 shadow-lg group hover:border-primary/50 transition-all">
                                    <div className="w-12 h-12 bg-primary/10 flex items-center justify-center rounded-2xl mb-3 text-primary group-hover:bg-primary group-hover:text-white transition-all">
                                        <Icon size={28} />
                                    </div>
                                    <span className="text-sm font-medium text-text-muted">{label}</span>
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
