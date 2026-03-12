import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import { ArrowLeft, CheckCircle2, Clock, Bell, RefreshCw, Target, ListTodo } from 'lucide-react';

const categories = ['Work', 'Study', 'Fitness', 'Spiritual', 'Personal', 'Programming'];
const priorities = ['Low', 'Medium', 'High'];

export default function CreateTask() {
    const navigate = useNavigate();
    const [form, setForm] = useState({ title: '', priority: 'high', startTime: '09:00', endTime: '11:00', category: 'Study' });
    const [loading, setLoading] = useState(false);

    const handleSubmit = async () => {
        if (!form.title.trim()) return;
        setLoading(true);
        try { await api.post('/tasks', form); navigate('/app/planner'); } catch (e) { } finally { setLoading(false); }
    };

    return (
        <div className="min-h-dvh bg-bg-dark max-w-2xl mx-auto flex flex-col">
            <header className="flex items-center justify-between px-6 py-6 sticky top-0 bg-bg-dark/80 backdrop-blur-md z-10">
                <button onClick={() => navigate(-1)} className="size-10 rounded-full hover:bg-primary/10 transition-colors flex items-center justify-center">
                    <ArrowLeft size={22} className="text-text-muted" />
                </button>
                <h1 className="text-xl font-bold tracking-tight text-white">Create Task</h1>
                <button onClick={handleSubmit} className="size-10 rounded-full hover:bg-primary/10 transition-colors flex items-center justify-center">
                    <CheckCircle2 size={22} className="text-primary" />
                </button>
            </header>

            <main className="flex-1 px-6 pb-12 space-y-8">
                <div className="bg-white/5 rounded-xl p-6 shadow-sm border border-white/5">
                    <div className="space-y-6">
                        <div className="flex flex-col gap-2">
                            <label className="text-sm font-semibold uppercase tracking-wider text-white/40">Task Title</label>
                            <input type="text" placeholder="Study JavaScript" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })}
                                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-lg text-white outline-none focus:border-primary transition-all placeholder:text-white/20" />
                        </div>

                        <div className="flex flex-col gap-3">
                            <label className="text-sm font-semibold uppercase tracking-wider text-white/40">Priority Level</label>
                            <div className="grid grid-cols-3 gap-2 bg-white/5 p-1 rounded-lg">
                                {priorities.map((p) => (
                                    <button key={p} onClick={() => setForm({ ...form, priority: p.toLowerCase() })}
                                        className={`py-2 text-sm font-medium rounded-md transition-all ${form.priority === p.toLowerCase() ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-white/40 hover:bg-white/5'}`}>
                                        {p}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            {[['Start Time', 'startTime'], ['End Time', 'endTime']].map(([label, key]) => (
                                <div key={key} className="flex flex-col gap-2">
                                    <label className="text-sm font-semibold uppercase tracking-wider text-white/40">{label}</label>
                                    <div className="relative">
                                        <input type="time" value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                                            className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm text-white outline-none focus:border-primary [color-scheme:dark]" />
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="flex flex-col gap-3">
                            <label className="text-sm font-semibold uppercase tracking-wider text-white/40">Category</label>
                            <div className="flex flex-wrap gap-2">
                                {categories.map((c) => (
                                    <button key={c} onClick={() => setForm({ ...form, category: c })}
                                        className={`px-4 py-1.5 rounded-full text-xs font-medium border transition-all ${form.category === c ? 'bg-primary/20 text-primary border-primary/30' : 'border-white/10 text-white/40 hover:bg-primary/5'}`}>
                                        {c}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {form.title && (
                    <div className="space-y-3">
                        <h4 className="text-xs font-bold uppercase tracking-widest text-white/40 px-1">Live Preview</h4>
                        <div className="bg-white/5 border-l-4 border-primary p-4 rounded-r-xl">
                            <p className="text-xs text-primary font-bold">{form.startTime} — {form.endTime}</p>
                            <h5 className="text-base font-bold mt-1 text-white">{form.title}</h5>
                            <div className="flex gap-2 mt-2">
                                <span className={`text-[10px] px-2 py-0.5 rounded font-bold uppercase ${form.priority === 'high' ? 'bg-red-500/20 text-red-400' : form.priority === 'medium' ? 'bg-yellow-500/20 text-yellow-400' : 'bg-green-500/20 text-green-400'}`}>
                                    Priority: {form.priority}
                                </span>
                                <span className="bg-primary/20 text-primary text-[10px] px-2 py-0.5 rounded font-bold uppercase">{form.category}</span>
                            </div>
                        </div>
                    </div>
                )}

                <div className="flex flex-col gap-3 pt-4">
                    <button onClick={handleSubmit} disabled={loading || !form.title.trim()}
                        className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/20 flex items-center justify-center gap-2 disabled:opacity-50">
                        <ListTodo size={20} /> Create Task
                    </button>
                    <button onClick={() => navigate(-1)} className="w-full bg-transparent border border-white/10 text-white/40 font-semibold py-4 rounded-xl hover:bg-white/5 transition-all">
                        Cancel
                    </button>
                </div>
            </main>
        </div>
    );
}
