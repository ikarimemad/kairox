import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { ArrowRight, Zap, Shield, ShieldCheck } from 'lucide-react';

export default function SignUp() {
    const { register } = useAuth();
    const navigate = useNavigate();
    const [form, setForm] = useState({ name: '', email: '', password: '', spiritualEnabled: true });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            const user = await register(form);
            navigate(user.onboardingCompleted ? '/app/dashboard' : '/onboarding/areas');
        } catch (err) {
            setError(err.response?.data?.error || 'Registration failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="relative min-h-dvh w-full flex flex-col items-center justify-center p-4 overflow-hidden bg-bg-dark">
            <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />

            {/* Top Bar */}
            <div className="fixed top-0 left-0 w-full flex items-center justify-between p-6 z-50">
                <Link to="/" className="flex items-center justify-center w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 transition-colors border border-white/10">
                    <ArrowRight className="text-white rotate-180" size={20} />
                </Link>
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                        <Zap className="text-white" size={20} />
                    </div>
                    <span className="text-white font-bold tracking-tight text-lg">Kairox Pro</span>
                </div>
                <div className="w-10 h-10" />
            </div>

            <main className="w-full max-w-md mt-16 z-10">
                <div className="text-center mb-10">
                    <h1 className="text-white text-4xl font-extrabold tracking-tight mb-3">Join the Elite</h1>
                    <p className="text-text-muted/70 text-base font-medium">Unlock your high-performance life operating system.</p>
                </div>

                <div className="glass-card rounded-2xl p-8 shadow-2xl relative overflow-hidden">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {error && <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-sm">{error}</div>}

                        <div className="space-y-2">
                            <label className="text-xs font-bold uppercase tracking-widest text-text-muted/50 ml-1">Full Name</label>
                            <input
                                type="text" required placeholder="Alexander Pierce"
                                value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                                className="w-full bg-white/5 border border-text-muted/20 rounded-xl px-4 py-4 text-white placeholder:text-text-muted/30 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-all"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-bold uppercase tracking-widest text-text-muted/50 ml-1">Professional Email</label>
                            <input
                                type="email" required placeholder="alexander@kairox.pro"
                                value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                                className="w-full bg-white/5 border border-text-muted/20 rounded-xl px-4 py-4 text-white placeholder:text-text-muted/30 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-all"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-bold uppercase tracking-widest text-text-muted/50 ml-1">Secure Password</label>
                            <input
                                type="password" required placeholder="••••••••••••" minLength={6}
                                value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })}
                                className="w-full bg-white/5 border border-text-muted/20 rounded-xl px-4 py-4 text-white placeholder:text-text-muted/30 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-all"
                            />
                        </div>

                        <div className="flex items-center justify-between py-4 border-y border-white/5">
                            <div className="flex flex-col">
                                <span className="text-sm font-semibold text-white">Enable Spiritual Tracker</span>
                                <span className="text-[11px] text-text-muted/50 font-medium">Mindfulness & focus metrics</span>
                            </div>
                            <button
                                type="button"
                                onClick={() => setForm({ ...form, spiritualEnabled: !form.spiritualEnabled })}
                                className={`w-12 h-6 rounded-full transition-all relative ${form.spiritualEnabled ? 'bg-primary' : 'bg-white/10'}`}
                            >
                                <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${form.spiritualEnabled ? 'left-7' : 'left-1'}`} />
                            </button>
                        </div>

                        <button
                            type="submit" disabled={loading}
                            className="w-full bg-gradient-to-r from-primary to-primary-dark text-white font-bold py-4 rounded-xl premium-glow hover:opacity-90 active:scale-[0.98] transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                        >
                            <span>{loading ? 'Creating...' : 'Initialize Pro Account'}</span>
                            <ArrowRight size={18} />
                        </button>
                    </form>

                    <div className="mt-8 pt-6 border-t border-white/5 text-center">
                        <p className="text-sm text-text-muted/50">
                            Already have an account?
                            <Link to="/login" className="text-primary font-bold hover:underline underline-offset-4 ml-1">Sign In</Link>
                        </p>
                    </div>
                </div>

                <div className="flex items-center justify-center gap-8 mt-10 opacity-40">
                    <div className="flex items-center gap-1.5">
                        <Shield size={14} />
                        <span className="text-[10px] font-bold uppercase tracking-widest">Encrypted</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <ShieldCheck size={14} />
                        <span className="text-[10px] font-bold uppercase tracking-widest">GDPR Compliant</span>
                    </div>
                </div>
            </main>

            <footer className="mt-auto py-8 text-[11px] text-text-muted/30 font-medium tracking-widest uppercase">
                © 2024 Kairox Technologies Inc. // Pro Edition
            </footer>
        </div>
    );
}
