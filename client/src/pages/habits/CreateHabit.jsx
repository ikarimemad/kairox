import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import { ArrowLeft, Check, Sun, Sunset, Moon, Bell, Save } from 'lucide-react';

const categories = ['Health', 'Learning', 'Productivity', 'Personal Growth', 'Spiritual'];
const times = [
    { id: 'morning', label: 'Morning', icon: Sun },
    { id: 'afternoon', label: 'Afternoon', icon: Sunset },
    { id: 'evening', label: 'Evening', icon: Moon },
];

export default function CreateHabit() {
    const navigate = useNavigate();
    const [form, setForm] = useState({ name: '', frequency: 'daily', time: 'morning', category: 'Productivity', reminder: true });
    const [loading, setLoading] = useState(false);

    const handleSubmit = async () => {
        if (!form.name.trim()) return;
        setLoading(true);
        try {
            await api.post('/habits', form);
            navigate('/app/habits');
        } catch (e) { } finally { setLoading(false); }
    };

    return (
        <div className="min-h-dvh bg-bg-dark">
            <header className="flex items-center justify-between px-4 py-6">
                <button onClick={() => navigate(-1)} className="size-10 rounded-full hover:bg-white/5 transition-colors flex items-center justify-center">
                    <ArrowLeft size={22} className="text-text-muted" />
                </button>
                <h1 className="text-lg font-bold tracking-tight text-white">Create Habit</h1>
                <button onClick={handleSubmit} className="size-10 rounded-full bg-primary/20 hover:bg-primary/30 text-primary transition-colors flex items-center justify-center">
                    <Check size={22} />
                </button>
            </header>

            <main className="flex-1 px-4 pb-24 space-y-6">
                <section className="bg-bg-card rounded-xl p-6 shadow-xl border border-white/5 space-y-6">
                    <div className="space-y-2">
                        <label className="text-sm font-semibold uppercase tracking-wider text-text-muted/60">Habit Name</label>
                        <input
                            type="text" placeholder="e.g. Deep Work Session"
                            value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                            className="w-full bg-bg-dark border border-text-muted/20 rounded-lg px-4 py-3 text-white placeholder:text-text-muted/30 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                        />
                    </div>

                    <div className="space-y-3">
                        <label className="text-sm font-semibold uppercase tracking-wider text-text-muted/60">Frequency</label>
                        <div className="flex p-1 bg-bg-dark rounded-lg">
                            {['daily', 'weekly'].map((f) => (
                                <button key={f} onClick={() => setForm({ ...form, frequency: f })}
                                    className={`flex-1 py-2 text-sm font-bold rounded-md transition-all ${form.frequency === f ? 'bg-primary text-white shadow-lg' : 'text-text-muted/60 hover:text-text-muted'}`}>
                                    {f.charAt(0).toUpperCase() + f.slice(1)}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-3">
                        <label className="text-sm font-semibold uppercase tracking-wider text-text-muted/60">Preferred Time</label>
                        <div className="grid grid-cols-3 gap-2">
                            {times.map(({ id, label, icon: Icon }) => (
                                <button key={id} onClick={() => setForm({ ...form, time: id })}
                                    className={`flex flex-col items-center justify-center py-3 px-2 rounded-lg border transition-all ${form.time === id ? 'border-primary bg-primary/10 text-primary' : 'border-text-muted/10 bg-bg-dark text-text-muted/60 hover:border-text-muted/30'
                                        }`}>
                                    <Icon size={20} className="mb-1" />
                                    <span className="text-xs font-bold">{label}</span>
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-3">
                        <label className="text-sm font-semibold uppercase tracking-wider text-text-muted/60">Category</label>
                        <div className="flex flex-wrap gap-2">
                            {categories.map((c) => (
                                <button key={c} onClick={() => setForm({ ...form, category: c })}
                                    className={`px-3 py-1.5 rounded-full text-xs font-bold border cursor-pointer transition-all ${form.category === c ? 'bg-primary border-primary text-white' : 'bg-bg-dark border-text-muted/20 text-text-muted/80 hover:border-primary'
                                        }`}>
                                    {c}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="flex items-center justify-between py-2">
                        <div className="flex items-center gap-3">
                            <Bell size={20} className="text-primary" />
                            <div>
                                <p className="text-sm font-bold text-white">Reminders</p>
                                <p className="text-xs text-text-muted/50">Notify me before scheduled time</p>
                            </div>
                        </div>
                        <button onClick={() => setForm({ ...form, reminder: !form.reminder })}
                            className={`w-11 h-6 rounded-full transition-all relative ${form.reminder ? 'bg-primary' : 'bg-white/10'}`}>
                            <div className={`absolute top-[2px] w-5 h-5 rounded-full bg-white transition-transform ${form.reminder ? 'left-[22px]' : 'left-[2px]'}`} />
                        </button>
                    </div>
                </section>

                {form.name && (
                    <section className="space-y-3">
                        <label className="text-sm font-semibold uppercase tracking-wider text-text-muted/60 px-2">Live Preview</label>
                        <div className="relative overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-transparent pointer-events-none" />
                            <div className="bg-bg-card/60 border border-primary/20 rounded-xl p-4 flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center text-primary">
                                        <Zap size={22} />
                                    </div>
                                    <div>
                                        <h4 className="text-sm font-bold text-white">{form.name}</h4>
                                        <p className="text-xs text-text-muted/60">{form.frequency} — {form.time} • {form.category}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                )}
            </main>

            <div className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-bg-dark via-bg-dark to-transparent">
                <button onClick={handleSubmit} disabled={loading || !form.name.trim()}
                    className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/20 flex items-center justify-center gap-2 transition-transform active:scale-95 disabled:opacity-50">
                    <Save size={20} /> Save Habit
                </button>
            </div>
        </div>
    );
}

function Zap(props) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width={props.size} height={props.size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" /></svg>
    );
}
