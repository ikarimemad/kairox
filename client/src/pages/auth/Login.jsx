import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { ArrowRight, Eye, EyeOff, BarChart3 } from 'lucide-react';

export default function Login() {
    const { login } = useAuth();
    const navigate = useNavigate();
    const [form, setForm] = useState({ email: '', password: '' });
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            const user = await login(form.email, form.password);
            navigate(user.onboardingCompleted ? '/app/dashboard' : '/onboarding/areas');
        } catch (err) {
            setError(err.response?.data?.error || 'Login failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-dvh flex items-center justify-center p-4 relative overflow-hidden bg-bg-dark">
            <div className="absolute inset-0 z-0 opacity-20 pointer-events-none overflow-hidden">
                <div className="absolute inset-0" style={{ background: 'radial-gradient(circle at center, rgba(61,131,189,0.15) 0%, transparent 70%)' }} />
            </div>
            <div className="absolute top-20 right-20 w-32 h-32 border-2 border-text-muted/10 rounded-full" />
            <div className="absolute top-24 right-24 w-24 h-24 border-2 border-primary/10 rounded-full border-t-primary/40 rotate-45" />

            <div className="relative z-10 w-full max-w-md bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-8 shadow-2xl">
                <div className="flex flex-col items-center mb-10">
                    <div className="bg-primary/10 p-3 rounded-xl mb-6">
                        <BarChart3 className="text-primary" size={36} />
                    </div>
                    <h1 className="text-text-muted text-3xl font-bold tracking-tight mb-2">Welcome Back</h1>
                    <p className="text-text-muted/70 text-center text-sm leading-relaxed">
                        Log in to continue <span className="text-primary font-medium">improving your life</span>.
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    {error && <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-sm">{error}</div>}

                    <div className="space-y-2">
                        <label className="block text-sm font-semibold text-text-muted/90 ml-1">Email</label>
                        <input
                            type="email" required placeholder="Enter your email address"
                            value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                            className="w-full h-12 px-4 rounded-lg border border-white/10 bg-white/5 text-white placeholder:text-white/30 focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all"
                        />
                    </div>

                    <div className="space-y-2">
                        <div className="flex items-center justify-between ml-1">
                            <label className="block text-sm font-semibold text-text-muted/90">Password</label>
                            <Link to="/forgot-password" className="text-xs font-medium text-primary hover:text-primary/80 transition-colors">
                                Forgot Password?
                            </Link>
                        </div>
                        <div className="relative">
                            <input
                                type={showPassword ? 'text' : 'password'} required placeholder="Enter your password"
                                value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })}
                                className="w-full h-12 px-4 pr-12 rounded-lg border border-white/10 bg-white/5 text-white placeholder:text-white/30 focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all"
                            />
                            <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 hover:text-primary transition-colors">
                                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                            </button>
                        </div>
                    </div>

                    <button
                        type="submit" disabled={loading}
                        className="w-full h-12 bg-primary hover:bg-primary/90 text-white font-bold rounded-lg shadow-lg shadow-primary/20 transition-all active:scale-[0.98] mt-4 flex items-center justify-center gap-2 disabled:opacity-50"
                    >
                        {loading ? 'Logging in...' : 'Log In'} <ArrowRight size={18} />
                    </button>
                </form>

                <div className="mt-10 text-center">
                    <p className="text-sm text-white/40">
                        Don't have an account?
                        <Link to="/signup" className="text-primary font-bold hover:underline ml-1">Create Account</Link>
                    </p>
                </div>
            </div>

            <div className="fixed bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 text-text-muted/30">
                <span className="text-[10px] font-bold uppercase tracking-widest">Secure Life OS Environment</span>
            </div>
        </div>
    );
}
