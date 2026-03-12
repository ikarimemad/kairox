import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../services/api';
import ProgressRing from '../../components/ProgressRing';
import { ArrowLeft, Edit, CheckCircle2, Circle } from 'lucide-react';

export default function GoalDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [goal, setGoal] = useState(null);

    useEffect(() => {
        api.get(`/goals/${id}`).then((r) => setGoal(r.data)).catch(() => navigate('/app/goals'));
    }, [id]);

    const toggleMilestone = async (msId) => {
        if (!goal) return;
        const updated = goal.milestones.map((m) => m.id === msId ? { ...m, done: !m.done } : m);
        const donePct = Math.round((updated.filter((m) => m.done).length / updated.length) * 100);
        try {
            const res = await api.put(`/goals/${id}`, { milestones: updated, progress: donePct });
            setGoal(res.data);
        } catch (e) { }
    };

    if (!goal) return <div className="min-h-dvh bg-bg-dark flex items-center justify-center"><div className="animate-pulse text-primary">Loading...</div></div>;

    return (
        <div className="min-h-dvh bg-bg-dark pb-24">
            <header className="sticky top-0 z-10 bg-bg-dark/80 backdrop-blur-md px-4 pt-6 pb-4 border-b border-white/5">
                <div className="flex items-center justify-between mb-4">
                    <button onClick={() => navigate(-1)} className="size-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center"><ArrowLeft size={22} /></button>
                    <h1 className="text-white font-bold text-lg">Goal Details</h1>
                    <button className="size-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center"><Edit size={22} /></button>
                </div>
            </header>

            <main className="p-4 space-y-6">
                {/* Overview */}
                <div className="bg-bg-card rounded-xl p-6 border border-white/5 flex items-center gap-6">
                    <ProgressRing size={120} progress={goal.progress} strokeWidth={6}>
                        <span className="text-2xl font-bold text-white">{goal.progress}%</span>
                    </ProgressRing>
                    <div className="flex-1">
                        <h2 className="text-xl font-extrabold text-white mb-1">{goal.name}</h2>
                        <p className="text-text-muted/60 text-sm">Deadline: {new Date(goal.deadline).toLocaleDateString()}</p>
                        <span className="mt-2 inline-block px-2 py-0.5 text-[10px] font-bold uppercase bg-primary/20 text-primary rounded">{goal.type}</span>
                    </div>
                </div>

                {/* Milestones */}
                <section>
                    <h3 className="text-sm font-bold uppercase tracking-widest text-text-muted/60 mb-4 px-1">Milestones</h3>
                    <div className="space-y-3">
                        {goal.milestones?.map((m) => (
                            <button key={m.id} onClick={() => toggleMilestone(m.id)}
                                className={`w-full flex items-center gap-4 p-4 rounded-xl border transition-all text-left ${m.done ? 'bg-primary/10 border-primary/30' : 'bg-bg-card border-white/5 hover:border-primary/30'}`}>
                                {m.done ? <CheckCircle2 size={22} className="text-primary shrink-0" /> : <Circle size={22} className="text-white/20 shrink-0" />}
                                <span className={`font-semibold ${m.done ? 'text-primary line-through' : 'text-white'}`}>{m.title}</span>
                            </button>
                        ))}
                    </div>
                </section>

                {/* Progress Bar */}
                <section className="bg-bg-card rounded-xl p-5 border border-white/5">
                    <div className="flex justify-between items-center mb-3">
                        <span className="text-sm font-bold text-white">Overall Progress</span>
                        <span className="text-primary font-bold text-sm">{goal.progress}%</span>
                    </div>
                    <div className="h-3 w-full bg-white/5 rounded-full overflow-hidden">
                        <div className={`h-full rounded-full transition-all ${goal.progress >= 70 ? 'bg-emerald-500' : 'bg-primary'}`} style={{ width: `${goal.progress}%` }} />
                    </div>
                </section>
            </main>
        </div>
    );
}
