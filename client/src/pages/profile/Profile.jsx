import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import { Settings, LogOut, Edit, Award, Target, CheckCircle2, Code, Dumbbell, Info } from 'lucide-react';
import ProgressRing from '../../components/ProgressRing';
import { useTranslation } from '../../hooks/useTranslation';
import api from '../../services/api';

export default function Profile() {
    const { user, logout } = useAuth();
    const { t } = useTranslation();
    const navigate = useNavigate();

    const [habits, setHabits] = useState([]);
    const [goals, setGoals] = useState([]);
    const [fitness, setFitness] = useState([]);
    const [study, setStudy] = useState([]);

    useEffect(() => {
        api.get('/habits').then((r) => setHabits(r.data)).catch(() => { });
        api.get('/goals').then((r) => setGoals(r.data)).catch(() => { });
        api.get('/fitness').then((r) => setFitness(r.data)).catch(() => { });
        api.get('/study').then((r) => setStudy(r.data)).catch(() => { });
    }, []);

    const handleLogout = () => { logout(); navigate('/'); };

    const studyHours = Math.round(study.reduce((acc, curr) => acc + (curr.duration || 0), 0) / 60);

    const stats = [
        { icon: CheckCircle2, label: t('dash.habits'), value: habits.reduce((acc, h) => acc + (h.totalCompletions || 0), 0) },
        { icon: Target, label: t('dash.goals'), value: goals.length },
        { icon: Code, label: t('profile.study_hours'), value: studyHours },
        { icon: Dumbbell, label: t('profile.workouts'), value: fitness.length },
    ];

    return (
        <div className="min-h-dvh bg-bg-dark pb-24">
            <header className="relative overflow-hidden bg-gradient-to-b from-primary/20 to-bg-dark pt-8 pb-12 px-6">
                <div className="absolute inset-0 bg-bg-dark/60" />
                <div className="relative flex items-start justify-between">
                    <div className="flex items-center gap-4">
                        <div className="size-20 rounded-2xl bg-primary/30 border-2 border-primary/50 flex items-center justify-center text-white text-3xl font-bold">{(user?.name || 'U')[0]}</div>
                        <div>
                            <h1 className="text-2xl font-extrabold text-white">{user?.name}</h1>
                            <p className="text-text-muted/60 text-sm">{user?.email}</p>
                            <div className="flex items-center gap-2 mt-2">
                                <span className="px-2 py-0.5 bg-primary text-white text-[10px] font-bold rounded uppercase">{t('dash.level')} {user?.level || 1}</span>
                                <span className="text-xs text-primary font-bold">{user?.xp || 0} {t('dash.xp')}</span>
                            </div>
                        </div>
                    </div>
                    <div className="flex gap-2">
                        <Link to="/app/settings" className="size-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center"><Settings size={18} className="text-text-muted" /></Link>
                    </div>
                </div>
            </header>

            <main className="px-4 -mt-6 space-y-6">
                <div className="bg-bg-card rounded-xl p-5 border border-white/5 shadow-xl">
                    <div className="flex items-center justify-between mb-3">
                        <span className="text-sm font-bold text-white">{t('profile.level_progress')}</span>
                        <span className="text-xs text-primary font-bold">{user?.xp || 0}/{user?.xpToNext || 100}</span>
                    </div>
                    <div className="h-3 bg-white/5 rounded-full overflow-hidden">
                        <div className="h-full bg-primary rounded-full" style={{ width: `${((user?.xp || 0) / (user?.xpToNext || 100)) * 100}%` }} />
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                    {stats.map(({ icon: Icon, label, value }) => (
                        <div key={label} className="bg-bg-card p-4 rounded-xl border border-white/5">
                            <Icon size={20} className="text-primary mb-2" />
                            <p className="text-[10px] text-text-muted/60 uppercase font-bold">{label}</p>
                            <p className="text-xl font-bold text-white">{value}</p>
                        </div>
                    ))}
                </div>

                {user?.bio && (
                    <div className="bg-bg-card p-5 rounded-xl border border-white/5">
                        <h3 className="text-sm font-bold text-white mb-2">{t('profile.bio')}</h3>
                        <p className="text-text-muted text-sm">{user.bio}</p>
                    </div>
                )}

                <div className="space-y-2">
                    <Link to="/app/developer-info" className="flex items-center gap-3 p-4 bg-bg-card rounded-xl border border-white/5 hover:border-primary/30 transition-colors">
                        <Info size={20} className="text-indigo-400" /><span className="text-white font-medium">{t('profile.about')}</span>
                    </Link>
                    <Link to="/app/settings" className="flex items-center gap-3 p-4 bg-bg-card rounded-xl border border-white/5 hover:border-primary/30 transition-colors">
                        <Settings size={20} className="text-primary" /><span className="text-white font-medium">{t('profile.settings')}</span>
                    </Link>
                    <button onClick={handleLogout} className="w-full flex items-center gap-3 p-4 bg-red-500/5 rounded-xl border border-red-500/10 hover:border-red-500/30 transition-colors">
                        <LogOut size={20} className="text-red-400" /><span className="text-red-400 font-medium">{t('profile.logout')}</span>
                    </button>
                </div>
            </main>
        </div>
    );
}
