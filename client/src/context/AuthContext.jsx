import { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';

const AuthContext = createContext(null);

export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(localStorage.getItem('kairox_token'));
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (token) {
            api.get('/users/me')
                .then((res) => setUser(res.data))
                .catch(() => { logout(); })
                .finally(() => setLoading(false));
        } else {
            setLoading(false);
        }
    }, [token]);

    // Apply global UI settings
    useEffect(() => {
        if (user) {
            const isDark = user.darkMode ?? true;
            document.body.classList.toggle('light', !isDark);
            document.documentElement.dir = user.language === 'ar' ? 'rtl' : 'ltr';
        } else {
            document.body.classList.remove('light');
            document.documentElement.dir = 'ltr';
        }
    }, [user?.darkMode, user?.language]);

    const login = async (email, password) => {
        const res = await api.post('/auth/login', { email, password });
        localStorage.setItem('kairox_token', res.data.token);
        localStorage.setItem('kairox_user', JSON.stringify(res.data.user));
        setToken(res.data.token);
        setUser(res.data.user);
        return res.data.user;
    };

    const register = async (data) => {
        const res = await api.post('/auth/register', data);
        localStorage.setItem('kairox_token', res.data.token);
        localStorage.setItem('kairox_user', JSON.stringify(res.data.user));
        setToken(res.data.token);
        setUser(res.data.user);
        return res.data.user;
    };

    const logout = () => {
        localStorage.removeItem('kairox_token');
        localStorage.removeItem('kairox_user');
        setToken(null);
        setUser(null);
    };

    const updateUser = (userData) => {
        setUser(prev => ({ ...prev, ...userData }));
    };

    return (
        <AuthContext.Provider value={{ user, token, loading, login, register, logout, updateUser }}>
            {children}
        </AuthContext.Provider>
    );
}
