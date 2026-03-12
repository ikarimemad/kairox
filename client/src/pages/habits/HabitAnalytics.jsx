import { useNavigate } from 'react-router-dom';
import ProgressRing from '../../components/ProgressRing';
import { ArrowLeft, MoreVertical, CalendarDays, BarChart3, Award, Zap, Info, Edit, Share2 } from 'lucide-react';

export default function HabitAnalytics() {
    const navigate = useNavigate();
    const weeklyData = [100, 20, 90, 95, 85, 15, 100];
    const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

    return (
        <div className="min-h-dvh bg-bg-dark pb-24 max-w-md mx-auto">
            <header className="sticky top-0 z-10 bg-bg-dark/80 backdrop-blur-md px-4 pt-6 pb-2">
                <div className="flex items-center justify-between mb-6">
                    <button onClick={() => navigate(-1)} className="size-10 rounded-full bg-primary/10 text-primary flex items-center justify-center"><ArrowLeft size={22} /></button>
                    <h1 className="text-xl font-bold text-white">Habit Analytics</h1>
                    <button className="size-10 rounded-full bg-primary/10 text-primary flex items-center justify-center"><MoreVertical size={22} /></button>
                </div>
                <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
                    {['Week', 'Month', '3 Months', 'Year'].map((t, i) => (
                        <button key={t} className={`px-5 py-2 rounded-full text-sm font-semibold whitespace-nowrap ${i === 0 ? 'bg-primary text-white' : 'bg-white/5 text-text-muted/60'}`}>{t}</button>
                    ))}
                </div>
            </header>

            <main className="px-4 py-4 space-y-6">
                {/* Completion Rate */}
                <div className="bg-white/5 p-6 rounded-xl border border-white/5">
                    <div className="flex items-center gap-6">
                        <ProgressRing size={112} progress={87} strokeWidth={3}>
                            <span className="text-2xl font-extrabold text-white">87%</span>
                        </ProgressRing>
                        <div className="space-y-2">
                            <h3 className="text-lg font-bold text-white">Completion Rate</h3>
                            <div className="space-y-1">
                                <div className="flex items-center gap-2 text-sm text-text-muted/60">
                                    <span className="size-2 rounded-full bg-primary" />
                                    <span>14/16 Days Completed</span>
                                </div>
                                <div className="flex items-center gap-2 text-sm text-text-muted/60">
                                    <span className="size-2 rounded-full bg-white/20" />
                                    <span>2 Days Missed</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Weekly Performance */}
                <section>
                    <h3 className="text-sm font-bold uppercase tracking-wider text-white/40 mb-4 px-1">Weekly Performance</h3>
                    <div className="bg-white/5 p-5 rounded-xl border border-white/5">
                        <div className="flex items-end justify-between h-40 gap-2">
                            {weeklyData.map((h, i) => (
                                <div key={i} className="flex flex-col items-center gap-2 flex-1">
                                    <div className={`w-full rounded-t-md ${h > 50 ? 'bg-primary' : 'bg-primary/40'}`} style={{ height: `${h}%` }} />
                                    <span className="text-xs font-medium text-white/40">{days[i]}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Insights */}
                <section>
                    <h3 className="text-sm font-bold uppercase tracking-wider text-white/40 mb-4 px-1">Insights</h3>
                    <div className="grid grid-cols-2 gap-4">
                        {[
                            { icon: CalendarDays, label: 'Best Day', value: 'Wednesday' },
                            { icon: BarChart3, label: 'Consistency', value: '9.2/10' },
                            { icon: Award, label: 'Longest Streak', value: '24 Days' },
                            { icon: Zap, label: 'Current Streak', value: '5 Days' },
                        ].map(({ icon: Icon, label, value }) => (
                            <div key={label} className="bg-white/5 p-4 rounded-xl border border-white/5">
                                <Icon size={20} className="text-primary mb-2" />
                                <p className="text-xs text-text-muted/60">{label}</p>
                                <p className="text-lg font-bold text-white">{value}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Quick Actions */}
                <section className="pb-8 space-y-3">
                    <button className="w-full flex items-center justify-between p-4 bg-primary text-white font-semibold rounded-xl transition-all active:scale-95">
                        <div className="flex items-center gap-3"><Info size={20} /><span>View Habit Details</span></div>
                        <ArrowLeft size={20} className="rotate-180" />
                    </button>
                    <div className="grid grid-cols-2 gap-3">
                        <button className="flex items-center justify-center gap-2 p-4 bg-white/5 border border-white/5 text-white font-semibold rounded-xl active:scale-95">
                            <Edit size={18} /><span>Edit</span>
                        </button>
                        <button className="flex items-center justify-center gap-2 p-4 bg-white/5 border border-white/5 text-white font-semibold rounded-xl active:scale-95">
                            <Share2 size={18} /><span>Export</span>
                        </button>
                    </div>
                </section>
            </main>
        </div>
    );
}
