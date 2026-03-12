import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import { ArrowLeft, Code, Save, Clock, BookOpen, NotepadText } from 'lucide-react';

export default function ProgrammingTracker() {
    const navigate = useNavigate();
    const [form, setForm] = useState({ topic: '', duration: '', notes: '' });
    const [saving, setSaving] = useState(false);

    const handleSave = async () => {
        if (!form.topic.trim()) return;
        setSaving(true);
        try {
            await api.post('/study', { ...form, duration: parseInt(form.duration) || 0 });
            navigate('/app/trackers');
        } catch (e) { } finally { setSaving(false); }
    };

    const weeklyHours = [1.5, 2.5, 3, 1, 2, 0.5, 0];
    const maxH = Math.max(...weeklyHours);

    return (
        <div className="min-h-dvh bg-bg-dark pb-24">
            <header className="flex items-center justify-between px-4 py-6">
                <button onClick={() => navigate(-1)} className="size-10 rounded-full hover:bg-white/5 flex items-center justify-center">
                    <ArrowLeft size={22} className="text-text-muted" />
                </button>
                <h1 className="text-lg font-bold text-white flex items-center gap-2"><Code size={20} className="text-primary" /> Programming</h1>
                <div className="w-10" />
            </header>

            <main className="px-4 space-y-6">
                {/* Stats */}
                <div className="bg-bg-card rounded-xl p-5 border border-white/5">
                    <div className="flex justify-between items-center mb-4">
                        <div>
                            <p className="text-[10px] text-text-muted uppercase font-bold">This Week</p>
                            <h4 className="text-2xl font-extrabold text-primary">10.5 <span className="text-sm font-normal text-text-muted/60">hours</span></h4>
                        </div>
                        <Code size={24} className="text-primary/50" />
                    </div>
                    <div className="flex items-end gap-1.5 h-16">
                        {weeklyHours.map((h, i) => (
                            <div key={i} className="w-full bg-primary/80 rounded-t-sm" style={{ height: `${(h / maxH) * 100}%` }} />
                        ))}
                    </div>
                    <div className="flex justify-between mt-2">
                        {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d) => (
                            <span key={d} className="text-[9px] text-text-muted/40 font-bold w-full text-center">{d}</span>
                        ))}
                    </div>
                </div>

                {/* Log Session Form */}
                <div className="bg-bg-card rounded-xl p-6 border border-white/5 space-y-5">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-primary">Log Study Session</h3>
                    <div className="space-y-2">
                        <label className="text-xs font-semibold text-white/40 flex items-center gap-1"><BookOpen size={14} /> Topic</label>
                        <input type="text" placeholder="e.g. JavaScript Async/Await" value={form.topic} onChange={(e) => setForm({ ...form, topic: e.target.value })}
                            className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white outline-none focus:border-primary placeholder:text-white/20" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-semibold text-white/40 flex items-center gap-1"><Clock size={14} /> Duration (minutes)</label>
                        <input type="number" placeholder="120" value={form.duration} onChange={(e) => setForm({ ...form, duration: e.target.value })}
                            className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white outline-none focus:border-primary placeholder:text-white/20" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-semibold text-white/40 flex items-center gap-1"><NotepadText size={14} /> Notes</label>
                        <textarea placeholder="What did you learn?" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} rows={3}
                            className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white outline-none focus:border-primary placeholder:text-white/20 resize-none" />
                    </div>
                </div>

                <button onClick={handleSave} disabled={saving || !form.topic.trim()}
                    className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/20 flex items-center justify-center gap-2 disabled:opacity-50">
                    <Save size={20} /> Log Session
                </button>
            </main>
        </div>
    );
}
