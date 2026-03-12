import { NavLink, useLocation } from 'react-router-dom';
import { LayoutDashboard, CalendarDays, Activity, Users, User } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation';

export default function BottomNav() {
    const location = useLocation();
    const { t } = useTranslation();

    const navItems = [
        { path: '/app/dashboard', icon: LayoutDashboard, label: t('nav.dashboard') },
        { path: '/app/planner', icon: CalendarDays, label: t('nav.planner') },
        { path: '/app/trackers', icon: Activity, label: t('nav.trackers') },
        { path: '/app/community', icon: Users, label: t('nav.community') },
        { path: '/app/profile', icon: User, label: t('nav.profile') },
    ];

    const isActive = (path) => location.pathname.startsWith(path);

    return (
        <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-white/5 bg-bg-dark/95 backdrop-blur-lg pb-safe">
            <div className="flex justify-around items-center px-2 py-3 max-w-lg mx-auto">
                {navItems.map(({ path, icon: Icon, label }) => (
                    <NavLink
                        key={path}
                        to={path}
                        className={`flex flex-col items-center gap-1 transition-colors ${isActive(path) ? 'text-primary' : 'text-text-muted/50 hover:text-text-muted'
                            }`}
                    >
                        <Icon size={22} className={isActive(path) ? 'fill-primary/20' : ''} />
                        <span className="text-[10px] font-bold uppercase tracking-tight">{label}</span>
                    </NavLink>
                ))}
            </div>
        </nav>
    );
}
