import { useState, useEffect } from 'react';
import { Users, Globe, Trophy, Activity, Heart, Award } from 'lucide-react';
import api from '../../services/api';
import { useTranslation } from '../../hooks/useTranslation';

export default function Community() {
    const { t } = useTranslation();
    const [activeTab, setActiveTab] = useState('feed');
    const [feed, setFeed] = useState([]);
    const [leaderboard, setLeaderboard] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchCommunityData = async () => {
            setLoading(true);
            try {
                const [feedRes, leaderRes] = await Promise.all([
                    api.get('/community/feed'),
                    api.get('/community/leaderboard')
                ]);
                setFeed(feedRes.data);
                setLeaderboard(leaderRes.data);
            } catch (error) {
                console.error("Failed to fetch community data", error);
            } finally {
                setLoading(false);
            }
        };

        fetchCommunityData();
    }, []);

    // Format human readable relative time
    const timeAgo = (dateStr) => {
        const seconds = Math.floor((new Date() - new Date(dateStr)) / 1000);
        let interval = seconds / 31536000;
        if (interval > 1) return Math.floor(interval) + "y";
        interval = seconds / 2592000;
        if (interval > 1) return Math.floor(interval) + "m";
        interval = seconds / 86400;
        if (interval > 1) return Math.floor(interval) + "d";
        interval = seconds / 3600;
        if (interval > 1) return Math.floor(interval) + "h";
        interval = seconds / 60;
        if (interval > 1) return Math.floor(interval) + " min";
        return Math.floor(seconds) + " s";
    };

    return (
        <div className="min-h-dvh bg-bg-dark pb-24">
            <header className="sticky top-0 z-10 bg-bg-dark/80 backdrop-blur-md px-4 pt-6 pb-4 border-b border-white/5">
                <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
                    <Users size={24} className="text-primary" /> {t('comm.title')}
                </h1>
                <p className="text-text-muted/60 text-sm mt-1">{t('comm.subtitle')}</p>

                {/* Tabs */}
                <div className="flex bg-white/5 rounded-xl p-1 mt-4">
                    <button
                        onClick={() => setActiveTab('feed')}
                        className={`flex-1 py-2 text-sm font-bold rounded-lg transition-colors flex items-center justify-center gap-2 ${activeTab === 'feed' ? 'bg-primary text-white shadow' : 'text-text-muted hover:text-white'}`}
                    >
                        <Activity size={16} /> {t('comm.feed')}
                    </button>
                    <button
                        onClick={() => setActiveTab('leaderboard')}
                        className={`flex-1 py-2 text-sm font-bold rounded-lg transition-colors flex items-center justify-center gap-2 ${activeTab === 'leaderboard' ? 'bg-primary text-white shadow' : 'text-text-muted hover:text-white'}`}
                    >
                        <Trophy size={16} /> {t('comm.leaderboard')}
                    </button>
                </div>
            </header>

            <main className="px-4 py-6 max-w-lg mx-auto">
                {loading ? (
                    <div className="flex justify-center items-center py-20">
                        <div className="size-8 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
                    </div>
                ) : activeTab === 'feed' ? (
                    <div className="space-y-4">
                        {feed.length === 0 ? (
                            <div className="text-center py-10 opacity-50">
                                <Globe size={40} className="mx-auto mb-3" />
                                <p>No recent activity</p>
                            </div>
                        ) : (
                            feed.map(item => (
                                <div key={item.id} className="bg-bg-card p-4 rounded-xl border border-white/5 shadow-sm">
                                    <div className="flex justify-between items-start mb-2">
                                        <div className="flex items-center gap-3">
                                            <div className="size-10 rounded-xl bg-primary/20 flex items-center justify-center font-bold text-primary">
                                                {item.user.avatar ? <img src={item.user.avatar} alt="avatar" className="rounded-xl w-full h-full object-cover" /> : item.user.name[0]}
                                            </div>
                                            <div>
                                                <p className="text-sm font-bold text-white">{item.user.name}</p>
                                                <p className="text-[10px] text-text-muted uppercase font-bold">{t('comm.level')} {item.user.level}</p>
                                            </div>
                                        </div>
                                        <span className="text-[10px] text-text-muted/50">{timeAgo(item.timestamp)}</span>
                                    </div>
                                    <p className="text-sm text-text-muted mt-3 mb-4">{item.content}</p>
                                    <div className="flex items-center gap-1.5 pt-3 border-t border-white/5">
                                        <button className="flex items-center gap-1.5 text-text-muted/50 hover:text-red-400 transition-colors">
                                            <Heart size={16} /> <span className="text-xs font-bold">{item.likes}</span>
                                        </button>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                ) : (
                    <div className="space-y-3">
                        {leaderboard.map((user, idx) => (
                            <div key={user.id} className={`flex items-center gap-4 p-4 rounded-xl border ${user.isCurrentUser ? 'bg-primary/10 border-primary/30' : 'bg-bg-card border-white/5'}`}>
                                <div className="flex flex-col items-center justify-center w-8 shrink-0">
                                    {idx === 0 ? <Award size={24} className="text-yellow-400" /> : 
                                     idx === 1 ? <Award size={24} className="text-gray-300" /> : 
                                     idx === 2 ? <Award size={24} className="text-amber-700" /> : 
                                     <span className="font-bold text-text-muted">#{user.rank}</span>}
                                </div>
                                
                                <div className="size-10 rounded-xl bg-primary/20 flex items-center justify-center font-bold text-primary shrink-0">
                                    {user.avatar ? <img src={user.avatar} alt="avatar" className="rounded-xl w-full h-full object-cover" /> : user.name[0]}
                                </div>
                                
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-bold text-white truncate">{user.name}</p>
                                    <p className="text-[10px] text-text-muted uppercase font-bold">{t('comm.level')} {user.level}</p>
                                </div>
                                
                                <div className="text-right shrink-0">
                                    <p className="text-sm font-extrabold text-white">{user.xp}</p>
                                    <p className="text-[10px] text-primary uppercase font-bold">{t('comm.xp')}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
}
