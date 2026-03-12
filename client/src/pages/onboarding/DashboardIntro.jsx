import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Target, CalendarDays, BarChart3, Zap, Dumbbell, Moon } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';
import ProgressRing from '../../components/ProgressRing';

export default function DashboardIntro() {
    const navigate = useNavigate();
    const { updateUser } = useAuth();

    const handleFinish = async () => {
        try {
            await api.put('/users/onboarding', { onboardingCompleted: true });
            updateUser({ onboardingCompleted: true });
        } catch (e) { }
        navigate('/app/dashboard');
    };

    return (
        <div className="min-h-dvh flex flex-col bg-bg-dark">
            <div className="flex items-center p-4 pb-2 justify-between">
                <button onClick={() => navigate(-1)} className="text-text-muted flex size-12 items-center justify-start">
                    <ArrowLeft size={24} />
                </button>
                <h2 className="text-white text-lg font-bold text-center flex-1 pr-12">Final Step</h2>
            </div>

            <div className="flex flex-col gap-3 p-4">
                <div className="flex justify-between">
                    <p className="text-text-muted text-base font-medium">Onboarding Complete</p>
                    <p className="text-text-muted text-sm">4 of 4</p>
                </div>
                <div className="rounded-full bg-primary/20 h-2 overflow-hidden">
                    <div className="h-full rounded-full bg-primary" style={{ width: '100%' }} />
                </div>
            </div>

            <div className="px-6 pt-6 pb-2 text-center">
                <h1 className="text-white tracking-tight text-[32px] font-extrabold leading-tight mb-3">Your Life Dashboard</h1>
                <p className="text-text-muted/80 text-base">Kairox brings your habits, goals, health, and productivity together in one place.</p>
            </div>

            {/* Dashboard Preview */}
            <div className="p-4">
                <div className="relative flex flex-col rounded-xl overflow-hidden bg-bg-surface border border-white/5 shadow-2xl">
                    <div className="p-6 space-y-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <span className="text-[10px] uppercase tracking-widest text-primary font-bold">Today's Focus</span>
                                <span className="text-xl font-bold text-white block">Control Center</span>
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-primary/5 border border-white/5 p-4 rounded-xl flex flex-col items-center text-center">
                                <ProgressRing size={64} progress={85} strokeWidth={3}>
                                    <span className="text-xs font-bold text-white">85%</span>
                                </ProgressRing>
                                <span className="text-[11px] font-semibold opacity-70 mt-2">Habits</span>
                            </div>
                            <div className="bg-primary/5 border border-white/5 p-4 rounded-xl flex flex-col items-center text-center">
                                <ProgressRing size={64} progress={62} strokeWidth={3}>
                                    <span className="text-xs font-bold text-white">62%</span>
                                </ProgressRing>
                                <span className="text-[11px] font-semibold opacity-70 mt-2">Goals</span>
                            </div>
                        </div>
                        <div className="space-y-3">
                            {[
                                { icon: Moon, label: 'Sleep Score', value: '88/100', pct: 88 },
                                { icon: Dumbbell, label: 'Daily Workout', value: 'Completed', pct: 100 },
                            ].map((item) => (
                                <div key={item.label} className="flex items-center gap-3 bg-primary/5 border border-white/5 p-3 rounded-lg">
                                    <item.icon size={20} className="text-primary" />
                                    <div className="flex-1">
                                        <div className="flex justify-between items-center mb-1">
                                            <span className="text-xs font-medium">{item.label}</span>
                                            <span className="text-xs text-primary font-bold">{item.value}</span>
                                        </div>
                                        <div className="h-1.5 w-full bg-primary/10 rounded-full overflow-hidden">
                                            <div className="h-full bg-primary" style={{ width: `${item.pct}%` }} />
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-bg-surface to-transparent pointer-events-none" />
                </div>
            </div>

            {/* Feature Highlights */}
            <div className="px-6 py-4 space-y-6">
                {[
                    { icon: Target, title: 'Track Your Habits', desc: 'Build powerful routines and maintain streaks with smart reminders.' },
                    { icon: CalendarDays, title: 'Plan Your Day', desc: 'Use the smart planner to organize your schedule and focus blocks.' },
                    { icon: BarChart3, title: 'Measure Your Growth', desc: 'See your progress with powerful life analytics and weekly insights.' },
                ].map((f) => (
                    <div key={f.title} className="flex items-start gap-4">
                        <div className="size-10 shrink-0 rounded-lg bg-primary/10 flex items-center justify-center">
                            <f.icon size={20} className="text-primary" />
                        </div>
                        <div>
                            <h3 className="text-white font-bold text-base">{f.title}</h3>
                            <p className="text-text-muted/70 text-sm">{f.desc}</p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-auto p-6">
                <button
                    onClick={handleFinish}
                    className="w-full py-4 bg-primary hover:bg-primary/90 text-white rounded-xl font-bold text-lg transition-all shadow-lg shadow-primary/20 active:scale-[0.98]"
                >
                    Enter Kairox
                </button>
                <p className="text-center mt-4 text-xs text-text-muted/50">By entering, you agree to our Terms of Service.</p>
            </div>
        </div>
    );
}
