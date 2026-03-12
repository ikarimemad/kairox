import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Sun, BookOpen, Dumbbell, BookMarked, Plus, X } from 'lucide-react';

const suggestedHabits = [
    { id: '1', name: 'Morning Routine', desc: 'Kickstart your day with energy', icon: Sun },
    { id: '2', name: 'Study', desc: 'Focus on learning new skills', icon: BookOpen },
    { id: '3', name: 'Gym', desc: 'Improve your physical health', icon: Dumbbell },
    { id: '4', name: 'Quran', desc: 'Daily spiritual connection', icon: BookMarked },
];

export default function HabitSetup() {
    const navigate = useNavigate();
    const [selected, setSelected] = useState(['1']);
    const [customHabit, setCustomHabit] = useState('');
    const [customHabits, setCustomHabits] = useState([]);

    const toggleHabit = (id) => {
        setSelected((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);
    };

    const addCustom = () => {
        if (customHabit.trim()) {
            const id = `custom_${Date.now()}`;
            setCustomHabits((prev) => [...prev, { id, name: customHabit.trim() }]);
            setSelected((prev) => [...prev, id]);
            setCustomHabit('');
        }
    };

    const removeCustom = (id) => {
        setCustomHabits((prev) => prev.filter((h) => h.id !== id));
        setSelected((prev) => prev.filter((x) => x !== id));
    };

    const selectedNames = [
        ...suggestedHabits.filter((h) => selected.includes(h.id)).map((h) => ({ id: h.id, name: h.name, isCustom: false })),
        ...customHabits.filter((h) => selected.includes(h.id)).map((h) => ({ ...h, isCustom: true })),
    ];

    return (
        <div className="min-h-dvh flex flex-col bg-bg-dark max-w-md mx-auto">
            <div className="flex items-center p-4 pb-2 justify-between">
                <button onClick={() => navigate(-1)} className="text-text-muted flex size-10 items-center justify-center hover:bg-white/5 rounded-full transition-colors">
                    <ArrowLeft size={24} />
                </button>
                <h2 className="text-text-muted text-sm font-semibold uppercase tracking-widest flex-1 text-center pr-10">Step 2 of 4</h2>
            </div>

            <div className="flex flex-col gap-2 p-4">
                <div className="flex justify-between items-end">
                    <p className="text-text-muted/60 text-xs font-medium">Onboarding Progress</p>
                    <p className="text-primary text-xs font-bold">50%</p>
                </div>
                <div className="rounded-full bg-white/10 h-1.5 overflow-hidden">
                    <div className="h-full bg-primary rounded-full transition-all duration-500" style={{ width: '50%' }} />
                </div>
            </div>

            <div className="px-4 pt-6 pb-2">
                <h1 className="text-white text-3xl font-bold leading-tight tracking-tight">Set Up Your First Habits</h1>
                <p className="text-text-muted/70 text-base mt-2">Start building routines that move your life forward.</p>
            </div>

            <div className="flex flex-col gap-3 p-4">
                {suggestedHabits.map(({ id, name, desc, icon: Icon }) => (
                    <label key={id} className="flex items-center gap-4 bg-white/5 border border-text-muted/10 p-4 rounded-xl cursor-pointer hover:border-primary/40 transition-all">
                        <div className="text-primary flex items-center justify-center rounded-lg bg-primary/10 shrink-0 size-12">
                            <Icon size={24} />
                        </div>
                        <div className="flex flex-col flex-1">
                            <p className="text-white text-base font-semibold">{name}</p>
                            <p className="text-text-muted/50 text-xs">{desc}</p>
                        </div>
                        <input
                            type="checkbox"
                            checked={selected.includes(id)}
                            onChange={() => toggleHabit(id)}
                            className="h-5 w-5 rounded border-text-muted/20 bg-transparent text-primary focus:ring-0 focus:ring-offset-0"
                        />
                    </label>
                ))}
            </div>

            <div className="px-4 py-2">
                <div className="relative flex items-center">
                    <input
                        type="text" placeholder="Add custom habit..."
                        value={customHabit} onChange={(e) => setCustomHabit(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && addCustom()}
                        className="w-full bg-white/5 border border-text-muted/10 rounded-xl py-3 pl-4 pr-12 text-white placeholder:text-text-muted/30 focus:border-primary/50 focus:ring-0 outline-none transition-all"
                    />
                    <button onClick={addCustom} className="absolute right-2 p-1.5 bg-primary text-white rounded-lg hover:bg-primary/80 transition-colors">
                        <Plus size={20} />
                    </button>
                </div>
            </div>

            {selectedNames.length > 0 && (
                <div className="px-4 py-6">
                    <p className="text-text-muted/40 text-xs font-bold uppercase tracking-widest mb-3">Selected Habits</p>
                    <div className="flex flex-wrap gap-2">
                        {selectedNames.map((h) => (
                            <div key={h.id} className="flex items-center gap-1.5 px-3 py-1.5 border border-primary text-primary rounded-full text-sm font-medium bg-primary/5">
                                {h.name}
                                {h.isCustom && (
                                    <button onClick={() => removeCustom(h.id)}><X size={12} /></button>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            )}

            <div className="flex-grow" />

            <div className="p-4 flex flex-col items-center gap-4 bg-bg-dark/80 backdrop-blur-md sticky bottom-0">
                <button
                    onClick={() => navigate('/onboarding/goals')}
                    className="w-full bg-primary py-4 rounded-xl text-white font-bold text-lg hover:bg-primary/90 transition-all shadow-lg shadow-primary/20"
                >
                    Continue
                </button>
                <button onClick={() => navigate('/onboarding/goals')} className="text-text-muted/50 text-sm font-medium hover:text-text-muted transition-colors pb-2">
                    Skip this step
                </button>
            </div>
        </div>
    );
}
