import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../../services/api';
import ProgressRing from '../../components/ProgressRing';
import { ArrowLeft, Plus, Clock, Moon, TrendingUp, Info } from 'lucide-react';

export default function SleepTracker() {
    const navigate = useNavigate();
    const [sleepLogs, setSleepLogs] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [form, setForm] = useState({ sleepTime: '23:00', wakeTime: '07:00', quality: 85 });

    useEffect(() => {
        fetchSleepLogs();
    }, []);

    const fetchSleepLogs = async () => {
        try {
            const res = await api.get('/sleep');
            setSleepLogs(res.data);
        } catch (err) {
            console.error('Failed to fetch sleep logs:', err);
        }
    };

    const handleSubmit = async () => {
        if (!form.sleepTime || !form.wakeTime) return;
        try {
            await api.post('/sleep', form);
            setForm({ sleepTime: '23:00', wakeTime: '07:00', quality: 85 });
            setShowForm(false);
            fetchSleepLogs();
        } catch (err) {
            console.error('Failed to add sleep log:', err);
        }
    };

    const avgQuality = sleepLogs.length ? Math.round(sleepLogs.reduce((sum, log) => sum + (log.quality || 0), 0) / sleepLogs.length) : 0;
    const calculateDuration = (sleep, wake) => {
        const [sh, sm] = sleep.split(':').map(Number);
        const [wh, wm] = wake.split(':').map(Number);
        let diff = (wh * 60 + wm) - (sh * 60 + sm);
        if (diff < 0) diff += 24 * 60;
        const hours = Math.floor(diff / 60);
        const mins = diff % 60;
        return `${hours}h ${mins}m`;
    };

    return (
        <div className="min-h-dvh bg-bg-dark pb-24">
            <header className="sticky top-0 z-20 bg-bg-dark/80 backdrop-blur-md px-4 py-4 flex items-center justify-between border-b border-white/5">
                <div className="flex items-center gap-3">
                    <button onClick={() => navigate(-1)} className="size-10 flex items-center justify-center rounded-lg hover:bg-white/5 transition-colors">
                        <ArrowLeft size={22} className="text-white" />
                    </button>
                    <div>
                        <h1 className="text-lg font-bold text-white">Sleep Tracker</h1>
                        <p className="text-xs text-text-muted/60">Monitor your rest quality</p>
                    </div>
                </div>
            </header>

            <main className="p-4 space-y-6 max-w-lg mx-auto">
                {/* Quality Summary */}
                <div className="bg-bg-card rounded-xl p-6 border border-white/5 shadow-lg">
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <p className="text-text-muted/60 text-sm font-medium">Average Sleep Quality</p>
                            <p className="text-3xl font-extrabold text-white mt-1">{avgQuality}%</p>
                        </div>
                        <ProgressRing size={80} progress={avgQuality} strokeWidth={4}>
                            <Moon className="text-primary" size={32} />
                        </ProgressRing>
                    </div>
                    <p className="text-xs text-text-muted/60 italic">
                        {sleepLogs.length === 0 ? 'Start logging to track your sleep' : `Based on ${sleepLogs.length} logs`}
                    </p>
                </div>

                {/* Sleep Logs */}
                <section>
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-sm font-bold uppercase tracking-widest text-text-muted/60">Recent Logs</h2>
                        <button onClick={() => setShowForm(!showForm)} className="flex items-center gap-2 px-3 py-1.5 bg-primary/20 text-primary text-xs font-bold rounded-lg hover:bg-primary/30 transition-colors">
                            <Plus size={14} /> Add Log
                        </button>
                    </div>

                    {showForm && (
                        <div className="bg-bg-card rounded-xl p-4 border border-white/5 mb-4 space-y-4">
                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <label className="text-xs font-semibold text-text-muted/70">Sleep Time</label>
                                    <input type="time" value={form.sleepTime} onChange={(e) => setForm({ ...form, sleepTime: e.target.value })}
                                        className="w-full mt-1 bg-bg-dark border border-white/10 rounded-lg px-3 py-2 text-white text-sm focus:border-primary outline-none transition-all" />
                                </div>
                                <div>
                                    <label className="text-xs font-semibold text-text-muted/70">Wake Time</label>
                                    <input type="time" value={form.wakeTime} onChange={(e) => setForm({ ...form, wakeTime: e.target.value })}
                                        className="w-full mt-1 bg-bg-dark border border-white/10 rounded-lg px-3 py-2 text-white text-sm focus:border-primary outline-none transition-all" />
                                </div>
                            </div>
                            <div>
                                <label className="text-xs font-semibold text-text-muted/70">Quality (0-100)</label>
                                <input type="range" min="0" max="100" value={form.quality} onChange={(e) => setForm({ ...form, quality: parseInt(e.target.value) })}
                                    className="w-full mt-2" />
                                <p className="text-xs text-primary font-bold mt-1">{form.quality}%</p>
                            </div>
                            <button onClick={handleSubmit} className="w-full h-10 bg-primary hover:bg-primary/90 text-white font-bold rounded-lg transition-colors">
                                Save Log
                            </button>
                        </div>
                    )}

                    <div className="space-y-3">
                        {sleepLogs.length === 0 ? (
                            <p className="text-center text-text-muted/50 text-sm py-8">No sleep logs yet. Start tracking!</p>
                        ) : (
                            sleepLogs.slice().reverse().map((log) => (
                                <div key={log.id} className="bg-bg-surface rounded-xl p-4 border border-white/5 flex items-center justify-between">
                                    <div>
                                        <p className="text-white font-bold text-sm">{log.sleepTime} → {log.wakeTime}</p>
                                        <p className="text-xs text-text-muted/60 mt-1">Duration: {calculateDuration(log.sleepTime, log.wakeTime)}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-primary font-bold text-lg">{log.quality}%</p>
                                        <p className="text-[10px] text-text-muted/50">{new Date(log.date).toLocaleDateString()}</p>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </section>

                {/* Tips */}
                <div className="bg-primary/10 border border-primary/30 rounded-xl p-4">
                    <div className="flex gap-3">
                        <Info size={16} className="text-primary shrink-0 mt-0.5" />
                        <div>
                            <p className="text-sm font-bold text-primary">Sleep Tips</p>
                            <p className="text-xs text-text-muted/70 mt-1">Aim for 7-9 hours. Consistent sleep schedule improves quality.</p>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
