import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Check, Sparkles, Dumbbell, Code, Heart, Moon, Target } from 'lucide-react';

const areas = [
    { id: 'habits', label: 'Habits', icon: Sparkles },
    { id: 'fitness', label: 'Fitness', icon: Dumbbell },
    { id: 'programming', label: 'Programming', icon: Code },
    { id: 'spiritual', label: 'Spiritual', icon: Heart },
    { id: 'sleep', label: 'Sleep', icon: Moon },
    { id: 'goals', label: 'Goals', icon: Target },
];

export default function LifeAreas() {
    const navigate = useNavigate();
    const [selected, setSelected] = useState(['habits']);

    const toggle = (id) => {
        setSelected((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);
    };

    return (
        <div className="min-h-dvh flex flex-col bg-bg-dark bg-gradient-muted">
            <div className="fixed inset-0 pointer-events-none -z-10 opacity-30">
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary rounded-full blur-[100px] -mr-32 -mt-32" />
                <div className="absolute bottom-0 left-0 w-48 h-48 bg-primary/20 rounded-full blur-[80px] -ml-24 -mb-24" />
            </div>

            <header className="p-4 pt-6">
                <div className="flex items-center justify-between mb-6">
                    <button onClick={() => navigate(-1)} className="text-text-muted/80 hover:text-white transition-colors">
                        <ArrowLeft size={24} />
                    </button>
                    <div className="flex-1 flex flex-col items-center px-4">
                        <span className="text-xs font-semibold uppercase tracking-widest text-primary mb-2">Step 1 of 4</span>
                        <div className="w-full max-w-[120px] h-1.5 bg-white/5 rounded-full overflow-hidden">
                            <div className="bg-primary h-full w-[25%] rounded-full" />
                        </div>
                    </div>
                    <div className="w-8" />
                </div>
                <div className="text-center px-2">
                    <h1 className="text-3xl font-bold tracking-tight text-white mb-3">Choose Your Life Areas</h1>
                    <p className="text-text-muted text-base max-w-xs mx-auto">Select the areas of life you want Kairox to help you improve.</p>
                </div>
            </header>

            <main className="flex-1 px-4 py-6 overflow-y-auto">
                <div className="grid grid-cols-2 gap-4">
                    {areas.map(({ id, label, icon: Icon }) => {
                        const isSelected = selected.includes(id);
                        return (
                            <button
                                key={id}
                                onClick={() => toggle(id)}
                                className={`relative cursor-pointer aspect-square rounded-xl p-4 flex flex-col justify-between transition-all duration-300 border-2 ${isSelected
                                        ? 'bg-primary/10 border-primary'
                                        : 'bg-white/3 border-text-muted/10 hover:border-text-muted/30'
                                    }`}
                            >
                                <div className="flex justify-between items-start">
                                    <Icon size={30} className={isSelected ? 'text-primary' : 'text-text-muted/60'} />
                                    {isSelected && <Check size={20} className="text-primary" />}
                                </div>
                                <p className={`font-semibold text-lg ${isSelected ? 'text-white' : 'text-text-muted'}`}>{label}</p>
                            </button>
                        );
                    })}
                </div>
            </main>

            <footer className="p-6 pb-10 flex flex-col gap-4">
                <button
                    onClick={() => navigate('/onboarding/habits')}
                    className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/20 transition-all active:scale-[0.98]"
                >
                    Continue
                </button>
                <button onClick={() => navigate('/onboarding/habits')} className="w-full py-2 text-text-muted/40 hover:text-text-muted/80 font-medium transition-colors">
                    Skip for now
                </button>
            </footer>
        </div>
    );
}
