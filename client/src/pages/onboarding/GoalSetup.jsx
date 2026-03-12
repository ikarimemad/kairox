import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Code, Dumbbell, BookOpen, Plus, X } from 'lucide-react';

const suggestedGoals = [
    { id: '1', name: 'Learn JavaScript', desc: 'Track your progress learning programming.', icon: Code },
    { id: '2', name: 'Gain 5kg', desc: 'Build strength and improve your physique.', icon: Dumbbell },
    { id: '3', name: 'Read Quran Daily', desc: 'Maintain consistent spiritual growth.', icon: BookOpen },
];

export default function GoalSetup() {
    const navigate = useNavigate();
    const [selected, setSelected] = useState(['1']);

    const toggle = (id) => {
        setSelected((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);
    };

    return (
        <div className="min-h-dvh flex flex-col bg-bg-dark">
            <header className="w-full px-6 pt-8 pb-4">
                <div className="flex items-center justify-between mb-6">
                    <button onClick={() => navigate(-1)} className="text-text-muted p-2 rounded-full hover:bg-primary/10 transition-colors">
                        <ArrowLeft size={24} />
                    </button>
                    <div className="flex gap-2">
                        {[1, 2, 3, 4].map((i) => (
                            <div key={i} className={`h-1.5 rounded-full ${i === 3 ? 'w-10 bg-primary' : 'w-6 bg-primary/20'}`} />
                        ))}
                    </div>
                    <div className="w-10" />
                </div>
                <h1 className="text-3xl font-extrabold tracking-tight text-slate-100 mb-2">Set Your First Goals</h1>
                <p className="text-text-muted/80 text-base">Define what you want to achieve and start making progress.</p>
            </header>

            <main className="flex-1 px-6 pb-24 overflow-y-auto">
                <section className="mb-8">
                    <h2 className="text-xs font-bold uppercase tracking-widest text-primary mb-4">Recommended Goals</h2>
                    <div className="grid grid-cols-2 gap-3">
                        {suggestedGoals.map(({ id, name, desc, icon: Icon }) => {
                            const isSelected = selected.includes(id);
                            return (
                                <button
                                    key={id}
                                    onClick={() => toggle(id)}
                                    className={`flex flex-col text-left p-4 rounded-xl border-2 transition-all ${isSelected ? 'border-primary bg-primary/10' : 'border-white/10 bg-bg-dark/50 hover:border-primary/50'
                                        }`}
                                >
                                    <Icon size={24} className={isSelected ? 'text-primary mb-3' : 'text-text-muted mb-3'} />
                                    <h3 className="font-bold text-sm mb-1 text-slate-100">{name}</h3>
                                    <p className="text-[10px] leading-tight text-text-muted/70">{desc}</p>
                                </button>
                            );
                        })}
                        <button className="flex flex-col items-center justify-center p-4 rounded-xl border border-dashed border-white/10 hover:bg-white/5 transition-all group">
                            <Plus size={20} className="text-text-muted/50 group-hover:text-primary transition-colors" />
                            <span className="text-xs font-medium text-text-muted/50 mt-1">Browse More</span>
                        </button>
                    </div>
                </section>

                {selected.length > 0 && (
                    <section className="mb-10">
                        <h2 className="text-xs font-bold uppercase tracking-widest text-primary mb-4">Current Selection</h2>
                        <div className="flex flex-wrap gap-2">
                            {suggestedGoals.filter((g) => selected.includes(g.id)).map((g) => (
                                <div key={g.id} className="flex items-center gap-2 bg-primary/10 border border-primary px-3 py-1.5 rounded-full text-xs font-medium text-primary">
                                    <span>{g.name}</span>
                                    <button onClick={() => toggle(g.id)}><X size={14} /></button>
                                </div>
                            ))}
                        </div>
                    </section>
                )}
            </main>

            <footer className="fixed bottom-0 left-0 right-0 bg-bg-dark/80 backdrop-blur-md px-6 py-6 border-t border-white/5">
                <button
                    onClick={() => navigate('/onboarding/intro')}
                    className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/20 active:scale-[0.98] transition-all"
                >
                    Continue
                </button>
                <button onClick={() => navigate('/onboarding/intro')} className="w-full mt-4 text-text-muted/60 text-sm font-medium hover:text-text-muted transition-colors">
                    Skip this step
                </button>
            </footer>
        </div>
    );
}
