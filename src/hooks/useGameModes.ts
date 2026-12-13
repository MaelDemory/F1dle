import { ArrowUpDown, Blocks, CalendarDays, Route, ScanFace, Trophy } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export function useGameModes() {
    const { t } = useLanguage();
    return [
        { to: '/game', icon: ScanFace, title: t.welcome.classicTitle, description: t.welcome.classicDescription },
        { to: '/guess-by-teams', icon: Route, title: t.welcome.byTeamsTitle, description: t.welcome.byTeamsDescription },
        { to: '/fill-the-grid', icon: CalendarDays, title: t.welcome.fillTheGridTitle, description: t.welcome.fillTheGridDescription },
        { to: '/higher-lower', icon: ArrowUpDown, title: t.welcome.higherLowerTitle, description: t.welcome.higherLowerDescription },
        { to: '/constructor-grid', icon: Trophy, title: t.welcome.constructorGridTitle, description: t.welcome.constructorGridDescription },
        { to: '/connections', icon: Blocks, title: t.welcome.connectionsTitle, description: t.welcome.connectionsDescription },
    ];
}
