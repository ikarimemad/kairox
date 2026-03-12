import { useAuth } from '../context/AuthContext';
import { translations } from '../locales/translations';

export function useTranslation() {
    const { user } = useAuth();
    const lang = user?.language || 'en';
    const dict = translations[lang] || translations['en'];

    const t = (key) => {
        return dict[key] || key; // Return the key itself if translation is missing
    };

    return { t, lang, isRtl: lang === 'ar' };
}
