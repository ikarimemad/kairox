import { Outlet } from 'react-router-dom';
import BottomNav from './BottomNav';

export default function AppLayout() {
    return (
        <div className="min-h-dvh bg-bg-dark pb-20">
            <Outlet />
            <BottomNav />
        </div>
    );
}
