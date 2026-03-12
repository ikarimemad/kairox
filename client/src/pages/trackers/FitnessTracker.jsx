import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import { ArrowLeft, Dumbbell, Plus, X, Save } from 'lucide-react';

export default function FitnessTracker() {
    const navigate = useNavigate();
    const [exercises, setExercises] = useState([{ name: '', sets: '', reps: '', weight: '' }]);
    const [type, setType] = useState('Upper Body');
    const [saving, setSaving] = useState(false);

    const addExercise = () => setExercises((p) => [...p, { name: '', sets: '', reps: '', weight: '' }]);
    const update = (i, field, val) => setExercises((p) => p.map((e, j) => j === i ? { ...e, [field]: val } : e));
    const remove = (i) => setExercises((p) => p.filter((_, j) => j !== i));

    const handleSave = async () => {
        setSaving(true);
        try {
            await api.post('/fitness', { type, exercises: exercises.filter((e) => e.name), duration: 60 });
            navigate('/app/trackers');
        } catch (e) { } finally { setSaving(false); }
    };

    return (
        <div className="min-h-dvh bg-bg-dark pb-24">
            <header className="flex items-center justify-between px-4 py-6">
                <button onClick={() => navigate(-1)} className="size-10 rounded-full hover:bg-white/5 flex items-center justify-center">
                    <ArrowLeft size={22} className="text-text-muted" />
                </button>
                <h1 className="text-lg font-bold text-white flex items-center gap-2"><Dumbbell size={20} className="text-primary" /> Log Workout</h1>
                <div className="w-10" />
            </header>

            <main className="px-4 space-y-6">
                <div className="space-y-2">
                    <label className="text-sm font-semibold uppercase tracking-wider text-white/40">Workout Type</label>
                    <div className="flex gap-2 flex-wrap">
                        {['Upper Body', 'Lower Body', 'Full Body', 'Cardio', 'Core'].map((t) => (
                            <button key={t} onClick={() => setType(t)}
                                className={`px-4 py-1.5 rounded-full text-xs font-bold border transition-all ${type === t ? 'bg-primary border-primary text-white' : 'border-white/10 text-white/40'}`}>
                                {t}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="space-y-4">
                    <label className="text-sm font-semibold uppercase tracking-wider text-white/40">Exercises</label>
                    {exercises.map((ex, i) => (
                        <div key={i} className="bg-bg-card rounded-xl p-4 border border-white/5 space-y-3">
                            <div className="flex items-center justify-between">
                                <span className="text-xs text-primary font-bold">Exercise {i + 1}</span>
                                {exercises.length > 1 && <button onClick={() => remove(i)}><X size={16} className="text-red-400" /></button>}
                            </div>
                            <input type="text" placeholder="Exercise name" value={ex.name} onChange={(e) => update(i, 'name', e.target.value)}
                                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white outline-none focus:border-primary placeholder:text-white/20" />
                            <div className="grid grid-cols-3 gap-2">
                                {[['Sets', 'sets'], ['Reps', 'reps'], ['Weight (kg)', 'weight']].map(([label, key]) => (
                                    <div key={key}>
                                        <label className="text-[10px] text-white/30 uppercase font-bold">{label}</label>
                                        <input type="number" value={ex[key]} onChange={(e) => update(i, key, e.target.value)}
                                            className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white outline-none focus:border-primary" />
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                    <button onClick={addExercise} className="w-full py-3 border border-dashed border-white/10 rounded-xl text-text-muted/50 flex items-center justify-center gap-2 hover:bg-white/5 transition-colors">
                        <Plus size={18} /> Add Exercise
                    </button>
                </div>

                <button onClick={handleSave} disabled={saving}
                    className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/20 flex items-center justify-center gap-2 disabled:opacity-50">
                    <Save size={20} /> Save Workout
                </button>
            </main>
        </div>
    );
}
