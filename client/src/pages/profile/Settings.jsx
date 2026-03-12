import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';
import { ArrowLeft, User, Bell, Moon, Shield, Globe, Palette, Save } from 'lucide-react';

export default function SettingsPage() {
    const navigate = useNavigate();
    const { user, updateUser } = useAuth();
    const [settings, setSettings] = useState({
        name: user?.name || '', email: user?.email || '', bio: user?.bio || '',
        notifications: user?.notifications ?? true, darkMode: user?.darkMode ?? true, language: user?.language || 'en',
        spiritualEnabled: user?.spiritualEnabled ?? true,
    });
    const [saving, setSaving] = useState(false);

    const handleSave = async () => {
        setSaving(true);
        try {
            const payload = {
                name: settings.name, bio: settings.bio, language: settings.language,
                spiritualEnabled: settings.spiritualEnabled, darkMode: settings.darkMode, notifications: settings.notifications
            };
            const res = await api.put('/users/me', payload);
            updateUser(res.data);
        } catch (e) { } finally { setSaving(false); }
    };

    const Toggle = ({ value, onChange }) => (
        <button onClick={() => onChange(!value)} className={`w-11 h-6 rounded-full transition-all relative ${value ? 'bg-primary' : 'bg-white/10'}`}>
            <div className={`absolute top-[2px] w-5 h-5 rounded-full bg-white transition-transform ${value ? 'left-[22px]' : 'left-[2px]'}`} />
        </button>
    );

    return (
        <div className="min-h-dvh bg-bg-dark pb-24">
            <header className="flex items-center justify-between px-4 py-6 border-b border-white/5">
                <button onClick={() => navigate(-1)} className="size-10 rounded-full hover:bg-white/5 flex items-center justify-center"><ArrowLeft size={22} className="text-text-muted" /></button>
                <h1 className="text-lg font-bold text-white">Settings</h1>
                <button onClick={handleSave} disabled={saving} className="size-10 rounded-full bg-primary/20 text-primary flex items-center justify-center"><Save size={22} /></button>
            </header>

            <main className="px-4 py-6 space-y-6">
                <section className="bg-bg-card rounded-xl p-5 border border-white/5 space-y-5">
                    <h3 className="text-xs font-bold uppercase tracking-widest text-primary">Account</h3>
                    <div className="space-y-2">
                        <label className="text-xs font-medium text-white/40 flex items-center gap-1"><User size={14} /> Name</label>
                        <input type="text" value={settings.name} onChange={(e) => setSettings({ ...settings, name: e.target.value })}
                            className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white outline-none focus:border-primary" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-medium text-white/40">Email</label>
                        <input type="email" value={settings.email} disabled
                            className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white/40 outline-none" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-medium text-white/40">Bio</label>
                        <textarea value={settings.bio} onChange={(e) => setSettings({ ...settings, bio: e.target.value })} rows={2}
                            className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white outline-none focus:border-primary resize-none" />
                    </div>
                </section>

                <section className="bg-bg-card rounded-xl p-5 border border-white/5 space-y-4">
                    <h3 className="text-xs font-bold uppercase tracking-widest text-primary">Preferences</h3>
                    {[
                        { icon: Bell, label: 'Notifications', desc: 'Push notifications', key: 'notifications' },
                        { icon: Moon, label: 'Dark Mode', desc: 'Always on', key: 'darkMode' },
                        { icon: Shield, label: 'Spiritual Tracker', desc: 'Quran, prayer tracking', key: 'spiritualEnabled' },
                    ].map(({ icon: Icon, label, desc, key }) => (
                        <div key={key} className="flex items-center justify-between py-2">
                            <div className="flex items-center gap-3">
                                <Icon size={20} className="text-primary" />
                                <div><p className="text-sm font-bold text-white">{label}</p><p className="text-xs text-text-muted/50">{desc}</p></div>
                            </div>
                            <Toggle value={settings[key]} onChange={(v) => setSettings({ ...settings, [key]: v })} />
                        </div>
                    ))}
                </section>

                <section className="bg-bg-card rounded-xl p-5 border border-white/5 space-y-4">
                    <h3 className="text-xs font-bold uppercase tracking-widest text-primary">Language</h3>
                    <div className="grid grid-cols-2 gap-2">
                        {[['en', 'English'], ['ar', 'العربية']].map(([code, label]) => (
                            <button key={code} onClick={() => setSettings({ ...settings, language: code })}
                                className={`py-3 rounded-lg text-sm font-bold border transition-all ${settings.language === code ? 'border-primary bg-primary/10 text-primary' : 'border-white/10 text-white/40'}`}>{label}</button>
                        ))}
                    </div>
                </section>
            </main>
        </div>
    );
}
