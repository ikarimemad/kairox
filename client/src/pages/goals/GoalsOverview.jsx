import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import ProgressRing from '../../components/ProgressRing';
import { Plus, Target } from 'lucide-react';

export default function GoalsOverview() {
    const [goals, setGoals] = useState([]);

    useEffect(() => {
        api.get('/goals').then((r) => setGoals(r.data)).catch(() => { });
    }, []);

    return (
        <div className="min-h-dvh bg-bg-dark pb-24">
            <header className="sticky top-0 z-10 bg-bg-dark/80 backdrop-blur-md px-4 pt-6 pb-4 border-b border-white/5">
                <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
                    <Target size={24} className="text-primary" /> My Goals
                </h1>
                <p className="text-text-muted/60 text-sm mt-1">Track your progress towards life objectives</p>
            </header>

            <main className="p-4 space-y-4">
                {goals.map((g) => (
                    <Link key={g.id} to={`/app/goals/${g.id}`} className="block bg-bg-card rounded-xl p-5 border border-white/5 hover:border-primary/30 transition-all">
                        <div className="flex items-center gap-4">
                            <ProgressRing size={56} progress={g.progress} strokeWidth={4}>
                                <span className="text-xs font-bold text-white">{g.progress}%</span>
                            </ProgressRing>
                            <div className="flex-1">
                                <h3 className="text-white font-bold text-base mb-1">{g.name}</h3>
                                <p className="text-text-muted/60 text-xs">Deadline: {new Date(g.deadline).toLocaleDateString()}</p>
                                <div className="mt-2 h-1.5 w-full bg-white/5 rounded-full">
                                    <div className={`h-full rounded-full ${g.progress >= 70 ? 'bg-emerald-500' : 'bg-primary'}`} style={{ width: `${g.progress}%` }} />
                                </div>
                            </div>
                        </div>
                        {g.milestones?.length > 0 && (
                            <div className="mt-3 flex gap-2 flex-wrap">
                                {g.milestones.map((m) => (
                                    <span key={m.id} className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${m.done ? 'bg-emerald-500/20 text-emerald-400 line-through' : 'bg-white/5 text-text-muted/60'}`}>
                                        {m.title}
                                    </span>
                                ))}
                            </div>
                        )}
                    </Link>
                ))}
            </main>

            <Link to="/app/goals/new" className="fixed bottom-24 right-6 size-14 rounded-full bg-primary text-white shadow-xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all z-40">
                <Plus size={28} />
            </Link>
        </div>
    );
}
