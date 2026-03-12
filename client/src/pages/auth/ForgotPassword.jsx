import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowLeft, ShieldCheck, HelpCircle } from 'lucide-react';
import api from '../../services/api';

export default function ForgotPassword() {
    const [email, setEmail] = useState('');
    const [sent, setSent] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            await api.post('/auth/forgot-password', { email });
            setSent(true);
        } catch (err) {
            setError(err.response?.data?.error || 'Something went wrong');
        }
    };

    return (
        <div className="min-h-dvh flex flex-col bg-bg-dark relative">
            <div className="fixed inset-0 bg-gradient-to-br from-bg-dark via-bg-dark to-primary/10 -z-10" />

            <div className="flex-1 flex flex-col items-center justify-center p-6 sm:p-8">
                <div className="w-full max-w-[400px] text-center mb-8">
                    <div className="inline-flex items-center justify-center size-14 rounded-xl bg-primary/20 text-primary mb-6">
                        <ShieldCheck size={30} />
                    </div>
                    <h1 className="text-3xl font-extrabold tracking-tight text-slate-100 mb-3">Reset Your Password</h1>
                    <p className="text-text-muted text-base leading-relaxed">
                        Enter your email address and we'll send you instructions to reset your password.
                    </p>
                </div>

                <div className="w-full max-w-[400px] bg-bg-card/50 border border-white/10 p-8 rounded-xl shadow-2xl backdrop-blur-sm">
                    {sent ? (
                        <div className="text-center space-y-4">
                            <div className="w-16 h-16 mx-auto bg-emerald-500/10 rounded-full flex items-center justify-center">
                                <ShieldCheck className="text-emerald-500" size={32} />
                            </div>
                            <h2 className="text-xl font-bold text-white">Check Your Email</h2>
                            <p className="text-text-muted text-sm">We've sent reset instructions to <strong className="text-primary">{email}</strong></p>
                            <Link to="/login" className="inline-flex items-center gap-2 text-primary font-semibold hover:text-primary/80 transition-colors mt-4">
                                <ArrowLeft size={18} /> Back to Login
                            </Link>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-6">
                            {error && <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-sm">{error}</div>}

                            <div className="space-y-2">
                                <label className="block text-sm font-medium text-text-muted">Email Address</label>
                                <input
                                    type="email" required placeholder="Enter your registered email"
                                    value={email} onChange={(e) => setEmail(e.target.value)}
                                    className="w-full py-3.5 px-4 bg-bg-dark/50 border border-white/10 rounded-lg text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                                />
                            </div>

                            <button type="submit" className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 px-6 rounded-xl shadow-lg shadow-primary/20 transition-all active:scale-[0.98] flex items-center justify-center gap-2 group">
                                <span>Send Reset Link</span>
                                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                            </button>
                        </form>
                    )}

                    {!sent && (
                        <div className="mt-8 text-center">
                            <Link to="/login" className="inline-flex items-center gap-2 text-primary hover:text-primary/80 font-semibold transition-colors">
                                <ArrowLeft size={18} /> Back to Login
                            </Link>
                        </div>
                    )}
                </div>

                <p className="mt-12 text-sm text-white/30 flex items-center gap-2">
                    <HelpCircle size={14} /> Need help? Contact Kairox Support
                </p>
            </div>
        </div>
    );
}
