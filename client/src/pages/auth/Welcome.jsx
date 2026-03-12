import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Target, BarChart3, Brain } from 'lucide-react';

export default function Welcome() {
    return (
        <div className="min-h-dvh bg-bg-dark text-text-muted relative overflow-hidden">
            {/* Background Decorations */}
            <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />

            {/* Nav */}
            <nav className="sticky top-0 z-50 flex items-center justify-between px-6 py-4 glass-card border-b border-white/5">
                <div className="flex items-center gap-3">
                    <div className="bg-primary p-1.5 rounded-lg flex items-center justify-center">
                        <Sparkles className="text-white" size={24} />
                    </div>
                    <h1 className="text-xl font-extrabold tracking-tight text-slate-100">
                        KAIROX <span className="text-primary">PRO</span>
                    </h1>
                </div>
                <div className="flex items-center gap-3">
                    <Link to="/login" className="px-5 py-2 text-sm font-bold text-text-muted hover:text-white transition-colors">
                        Login
                    </Link>
                    <Link to="/signup" className="px-5 py-2 text-sm font-bold bg-primary text-white rounded-lg hover:bg-primary/90 transition-all">
                        Sign Up
                    </Link>
                </div>
            </nav>

            {/* Hero */}
            <section className="relative hero-gradient pt-16 pb-24 px-6">
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div className="flex flex-col gap-8">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 w-fit">
                            <Sparkles className="text-primary" size={14} />
                            <span className="text-primary text-xs font-bold uppercase tracking-widest">High-Performance Edition</span>
                        </div>
                        <div className="space-y-4">
                            <h1 className="text-5xl md:text-7xl font-extrabold leading-[1.1] tracking-tight text-slate-100">
                                Your Life. <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-text-muted">
                                    Structured. Improved.
                                </span>
                            </h1>
                            <p className="text-lg text-text-muted max-w-lg leading-relaxed">
                                Kairox Pro is the elite Life Operating System designed for high-performers seeking peak efficiency and data-driven growth.
                            </p>
                        </div>
                        <div className="flex flex-wrap gap-4">
                            <Link
                                to="/signup"
                                className="flex items-center gap-2 px-8 py-4 bg-primary text-white font-bold rounded-xl shadow-lg shadow-primary/20 hover:scale-[1.02] transition-transform"
                            >
                                Start Free Trial <ArrowRight size={18} />
                            </Link>
                            <Link
                                to="/login"
                                className="flex items-center gap-2 px-8 py-4 glass-card text-slate-100 font-bold rounded-xl border border-white/10 hover:bg-white/5 transition-colors"
                            >
                                View Demo
                            </Link>
                        </div>
                    </div>

                    <div className="relative hidden lg:block">
                        <div className="aspect-square glass-card rounded-3xl p-8 relative overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-text-muted/5" />
                            <div className="relative h-full w-full border border-white/5 rounded-2xl flex items-center justify-center bg-bg-dark/40"
                                style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, #3d83bd33 1px, transparent 0)', backgroundSize: '24px 24px' }}>
                                <BarChart3 className="text-primary/40" size={120} />
                            </div>
                            <div className="absolute top-10 right-10 glass-card p-4 rounded-xl border border-primary/30 animate-pulse">
                                <div className="flex items-center gap-3">
                                    <div className="h-2 w-2 rounded-full bg-primary" />
                                    <span className="text-xs font-mono text-text-muted">SYSTEM_OPTIMIZED</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats */}
            <section className="px-6 -mt-12 relative z-10">
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
                    {[
                        { label: 'Active Users', value: '10k+', change: '+12%' },
                        { label: 'Daily Optimizations', value: '500k+', change: '+25%' },
                        { label: 'Efficiency Gain', value: '40%', change: '+18%' },
                    ].map((stat) => (
                        <div key={stat.label} className="glass-card p-8 rounded-2xl flex flex-col gap-2">
                            <span className="text-text-muted text-sm font-semibold uppercase tracking-wider">{stat.label}</span>
                            <div className="flex items-baseline gap-2">
                                <span className="text-3xl font-bold text-slate-100">{stat.value}</span>
                                <span className="text-emerald-500 text-sm font-bold">{stat.change}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Features */}
            <section className="py-24 px-6 max-w-7xl mx-auto">
                <div className="text-center mb-16 space-y-4">
                    <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-slate-100">
                        The <span className="text-primary">Pro</span> Ecosystem
                    </h2>
                    <p className="text-text-muted text-lg max-w-2xl mx-auto">
                        Engineered for those who demand the highest precision in their daily operations.
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {[
                        { icon: Target, title: 'Habit Tracking', desc: 'Quantify your discipline with military-grade consistency metrics and behavioral patterns.' },
                        { icon: Sparkles, title: 'Smart Daily Planner', desc: 'Algorithmically prioritized tasks synchronized with your peak cognitive hours.' },
                        { icon: BarChart3, title: 'Life Analytics', desc: 'Deep-dive into your biometrics, time allocation, and productivity throughput.' },
                        { icon: Brain, title: 'AI Life Coach', desc: 'Neural-network powered advisory for habit optimization and mental clarity.' },
                    ].map((f) => (
                        <div key={f.title} className="glass-card p-8 rounded-3xl group hover:border-primary/50 transition-all duration-300">
                            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary transition-colors">
                                <f.icon className="text-primary group-hover:text-white" size={24} />
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-slate-100">{f.title}</h3>
                            <p className="text-text-muted text-sm leading-relaxed">{f.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Footer */}
            <footer className="py-8 text-center text-xs text-text-muted/30 font-medium tracking-widest uppercase border-t border-white/5">
                © 2024 Kairox Technologies Inc. // Pro Edition
            </footer>
        </div>
    );
}
