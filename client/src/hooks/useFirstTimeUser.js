import { useState, useEffect } from 'react';

export function useFirstTimeUser() {
    const [isFirstTime, setIsFirstTime] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check if this is the user's first visit
        const hasVisited = localStorage.getItem('kairox_first_visit');
        if (!hasVisited) {
            setIsFirstTime(true);
        }
        setLoading(false);
    }, []);

    const markAsVisited = () => {
        localStorage.setItem('kairox_first_visit', 'true');
        setIsFirstTime(false);
    };

    return { isFirstTime, loading, markAsVisited };
}
