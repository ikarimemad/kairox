import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import { ArrowLeft, Plus, X } from 'lucide-react';

export default function CreateGoal() {
    const navigate = useNavigate();
    const [form, setForm] = useState({ name: '', deadline: '', type: 'milestone' });
    const [milestones, setMilestones] = useState([]);
    const [msInput, setMsInput] = useState('');
    const [loading, setLoading] = useState(false);

    const addMilestone = () => {
        if (msInput.trim()) { setMilestones((p) => [...p, msInput.trim()]); setMsInput(''); }
    };

    const handleSubmit = async () => {
        if (!form.name.trim()) return;
        setLoading(true);
        try {
            await api.post('/goals', { ...form, milestones: milestones.map((t) => ({ title: t })) });
            navigate('/app/goals');
        } catch (e) { } finally { setLoading(false); }
    };

    return (
        <div className="min-h-dvh bg-bg-dark flex flex-col">
            <header className="flex items-center justify-between px-6 py-6">
                <button onClick={() => navigate(-1)} className="size-10 rounded-full hover:bg-white/5 flex items-center justify-center">
                    <ArrowLeft size={22} className="text-text-muted" />
                </button>
                <h1 className="text-xl font-bold text-white">Create Goal</h1>
                <div className="w-10" />
            </header>

            <main className="flex-1 px-6 pb-12 space-y-6">
                <div className="bg-white/5 rounded-xl p-6 border border-white/5 space-y-6">
                    <div className="space-y-2">
                        <label className="text-sm font-semibold uppercase tracking-wider text-white/40">Goal Name</label>
                        <input type="text" placeholder="e.g. Learn JavaScript" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                            className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white outline-none focus:border-primary transition-all placeholder:text-white/20" />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-semibold uppercase tracking-wider text-white/40">Deadline</label>
                        <input type="date" value={form.deadline} onChange={(e) => setForm({ ...form, deadline: e.target.value })}
                            className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white outline-none focus:border-primary [color-scheme:dark]" />
                    </div>

                    <div className="space-y-3">
                        <label className="text-sm font-semibold uppercase tracking-wider text-white/40">Progress Type</label>
                        <div className="grid grid-cols-3 gap-2">
                            {['milestone', 'numeric', 'completion'].map((t) => (
                                <button key={t} onClick={() => setForm({ ...form, type: t })}
                                    className={`py-2 text-sm font-medium rounded-lg border transition-all capitalize ${form.type === t ? 'border-primary bg-primary/10 text-primary' : 'border-white/10 text-white/40'}`}>
                                    {t}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-3">
                        <label className="text-sm font-semibold uppercase tracking-wider text-white/40">Milestones</label>
                        <div className="flex gap-2">
                            <input type="text" placeholder="Add a milestone..." value={msInput} onChange={(e) => setMsInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && addMilestone()}
                                className="flex-1 bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm text-white outline-none focus:border-primary placeholder:text-white/20" />
                            <button onClick={addMilestone} className="bg-primary text-white px-4 rounded-lg font-bold"><Plus size={20} /></button>
                        </div>
                        {milestones.length > 0 && (
                            <div className="flex flex-wrap gap-2 mt-2">
                                {milestones.map((m, i) => (
                                    <div key={i} className="flex items-center gap-1.5 px-3 py-1.5 bg-primary/10 border border-primary rounded-full text-xs text-primary font-medium">
                                        {m} <button onClick={() => setMilestones((p) => p.filter((_, j) => j !== i))}><X size={12} /></button>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                <button onClick={handleSubmit} disabled={loading || !form.name.trim()}
                    className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/20 disabled:opacity-50">
                    Create Goal
                </button>
            </main>
        </div>
    );
}
