import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Play, Pause, RotateCcw, Coffee, Brain } from 'lucide-react';

export default function FocusMode() {
    const navigate = useNavigate();
    const [mode, setMode] = useState('focus'); // focus | break
    const [duration] = useState(25 * 60);
    const [timeLeft, setTimeLeft] = useState(25 * 60);
    const [running, setRunning] = useState(false);
    const [sessions, setSessions] = useState(0);

    useEffect(() => {
        let id;
        if (running && timeLeft > 0) { id = setInterval(() => setTimeLeft((t) => t - 1), 1000); }
        else if (timeLeft === 0) {
            setRunning(false);
            if (mode === 'focus') { setSessions((s) => s + 1); setMode('break'); setTimeLeft(5 * 60); }
            else { setMode('focus'); setTimeLeft(25 * 60); }
        }
        return () => clearInterval(id);
    }, [running, timeLeft, mode]);

    const pct = ((duration - timeLeft) / duration) * 100;
    const mins = Math.floor(timeLeft / 60);
    const secs = timeLeft % 60;

    return (
        <div className="min-h-dvh bg-bg-dark flex flex-col items-center">
            <header className="w-full flex items-center justify-between px-4 py-6">
                <button onClick={() => navigate(-1)} className="size-10 rounded-full hover:bg-white/5 flex items-center justify-center"><ArrowLeft size={22} className="text-text-muted" /></button>
                <h1 className="text-lg font-bold text-white">Focus Mode</h1>
                <div className="w-10" />
            </header>
            <main className="flex-1 flex flex-col items-center justify-center gap-8 px-6">
                <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20">
                    {mode === 'focus' ? <Brain size={16} className="text-primary" /> : <Coffee size={16} className="text-primary" />}
                    <span className="text-primary text-xs font-bold uppercase">{mode === 'focus' ? 'Deep Focus' : 'Break Time'}</span>
                </div>
                <div className="relative">
                    <svg width="240" height="240" className="-rotate-90">
                        <circle cx="120" cy="120" r="110" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="8" />
                        <circle cx="120" cy="120" r="110" fill="none" stroke="#3d83bd" strokeWidth="8" strokeLinecap="round" strokeDasharray={2 * Math.PI * 110} strokeDashoffset={2 * Math.PI * 110 * (1 - pct / 100)} />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-6xl font-extrabold text-white tracking-tight">{String(mins).padStart(2, '0')}:{String(secs).padStart(2, '0')}</span>
                        <span className="text-sm text-text-muted/60 mt-1">{sessions} sessions completed</span>
                    </div>
                </div>
                <div className="flex gap-4">
                    <button onClick={() => { setTimeLeft(mode === 'focus' ? 25 * 60 : 5 * 60); setRunning(false); }} className="size-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-text-muted hover:text-white transition-colors"><RotateCcw size={22} /></button>
                    <button onClick={() => setRunning(!running)} className="size-20 rounded-full bg-primary text-white flex items-center justify-center shadow-xl shadow-primary/30 hover:scale-105 active:scale-95 transition-transform">
                        {running ? <Pause size={32} /> : <Play size={32} className="ml-1" />}
                    </button>
                    <div className="size-14" />
                </div>
            </main>
        </div>
    );
}
