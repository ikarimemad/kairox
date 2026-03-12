import { Link } from 'react-router-dom';
import { Dumbbell, Code, Moon, Heart, Target, TrendingUp } from 'lucide-react';

const trackers = [
    { id: 'habits', label: 'Habits', desc: 'Track daily routines & streaks', icon: Target, link: '/app/habits', color: 'text-primary' },
    { id: 'goals', label: 'Goals', desc: 'Monitor your life objectives', icon: TrendingUp, link: '/app/goals', color: 'text-emerald-500' },
    { id: 'fitness', label: 'Fitness', desc: 'Workouts & strength progress', icon: Dumbbell, link: '/app/trackers/fitness', color: 'text-orange-500' },
    { id: 'sleep', label: 'Sleep', desc: 'Sleep quality & consistency', icon: Moon, link: '/app/trackers/sleep', color: 'text-indigo-400' },
    { id: 'programming', label: 'Programming', desc: 'Coding hours & learning path', icon: Code, link: '/app/trackers/programming', color: 'text-cyan-400' },
    { id: 'spiritual', label: 'Spiritual', desc: 'Prayer, Quran & mindfulness', icon: Heart, link: '/app/trackers/spiritual', color: 'text-pink-400' },
];

export default function TrackersHome() {
    return (
        <div className="min-h-dvh bg-bg-dark pb-24">
            <header className="sticky top-0 z-10 bg-bg-dark/80 backdrop-blur-md px-4 pt-6 pb-4 border-b border-white/5">
                <h1 className="text-2xl font-extrabold text-white">Trackers</h1>
                <p className="text-text-muted/60 text-sm mt-1">Monitor every area of your life</p>
            </header>

            <main className="p-4 grid grid-cols-2 gap-4">
                {trackers.map(({ id, label, desc, icon: Icon, link, color }) => (
                    <Link key={id} to={link}
                        className="bg-bg-card rounded-xl p-5 border border-white/5 hover:border-primary/30 transition-all flex flex-col gap-3 group">
                        <div className={`size-12 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-primary/10 transition-colors ${color}`}>
                            <Icon size={24} />
                        </div>
                        <div>
                            <h3 className="text-white font-bold text-base">{label}</h3>
                            <p className="text-text-muted/50 text-xs mt-1">{desc}</p>
                        </div>
                    </Link>
                ))}
            </main>
        </div>
    );
}
