import { useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, CircleHelp, Gamepad2, Settings, Trophy, Users, X } from 'lucide-react';
import { useGameModes } from '../hooks/useGameModes';
import { useScrollEdge } from '../hooks/useScrollEdge';
import { useLanguage } from '../i18n/LanguageContext';
import { HelpModal } from './HelpModal';
import { LanguageSwitch } from './LanguageSwitch';
import { ThemeSwitch } from './ThemeSwitch';

export const AppHeader = () => {
    const { t } = useLanguage();
    const { navigation, help, language, close } = t.common;
    const { pathname } = useLocation();
    const modes = useGameModes();
    const inGame = modes.some(mode => mode.to === pathname);
    const scrolled = useScrollEdge();
    const [showHelp, setShowHelp] = useState(false);
    const [showModes, setShowModes] = useState(false);
    const switcher = useRef<HTMLButtonElement>(null);
    const settings = useRef<HTMLDialogElement>(null);
    const icon = 'hidden h-4 w-4 sm:block';

    return (
        <>
            <header className={`sticky top-0 z-30 bg-asphalt text-white ${scrolled ? 'shadow-2' : ''}`}>
                <nav className="mx-auto flex h-12 max-w-[1440px] items-center justify-between px-[4%] text-[13px] font-semibold sm:h-14 sm:justify-start sm:gap-[3vw] sm:text-sm">
                    <Link to="/" aria-label={navigation.home} className={`h-full items-center sm:mr-2 sm:flex ${pathname === '/' ? 'hidden' : 'flex'}`}>
                        <span className="h-[14px] w-[21px] -skew-x-[22deg] bg-[repeating-conic-gradient(white_0_25%,transparent_0_50%)] bg-[length:14px_14px] sm:h-[21px] sm:w-[35px]" />
                    </Link>
                    <div className="relative flex h-full" onBlur={event => {
                        if (!event.currentTarget.contains(event.relatedTarget)) setShowModes(false);
                    }} onKeyDown={event => {
                        if (event.key === 'Escape' && showModes) {
                            setShowModes(false);
                            switcher.current?.focus();
                        }
                    }}>
                        <Link className="paddock-nav" to="/" aria-current={pathname === '/' ? 'page' : inGame ? 'location' : undefined}>
                            <Gamepad2 className={icon} />{navigation.game}
                        </Link>
                        {pathname !== '/' && (
                            <button ref={switcher} aria-label={navigation.modes} aria-expanded={showModes}
                                className="px-1.5 hover:text-[#ff998b]" onClick={() => setShowModes(!showModes)}>
                                <ChevronDown size={16} className={showModes ? 'rotate-180' : ''} />
                            </button>
                        )}
                        {showModes && (
                            <div className="absolute left-0 top-full mt-1 w-56 rounded-md border border-border bg-surface p-1 text-foreground shadow-2">
                                {modes.map(({ to, title, icon: Icon }) => (
                                    <NavLink key={to} to={to} onClick={() => setShowModes(false)}
                                        className="flex items-center gap-3 rounded-sm px-3 py-3 hover:bg-background aria-[current=page]:text-accent">
                                        <Icon size={17} />{title}
                                    </NavLink>
                                ))}
                            </div>
                        )}
                    </div>
                    <NavLink to="/drivers" className="paddock-nav"><Users className={icon} />{navigation.drivers}</NavLink>
                    <NavLink to="/results" className="paddock-nav"><Trophy className={icon} />{navigation.results}</NavLink>
                    <button className="paddock-nav sm:ml-auto" aria-label={help} onClick={() => setShowHelp(true)}>
                        <CircleHelp size={17} className={pathname === '/' ? icon : ''} />
                        <span className={pathname === '/' ? '' : 'hidden sm:inline'}>{help}</span>
                    </button>
                    <button className="paddock-nav -mx-2 px-2.5" aria-label={language + ' / ' + t.theme.label} onClick={() => settings.current?.showModal()}>
                        <Settings size={19} />
                    </button>
                </nav>
            </header>
            <HelpModal open={showHelp} onClose={() => setShowHelp(false)} />
            <dialog ref={settings} aria-labelledby="preferences" className="m-auto max-w-full rounded-lg bg-surface p-3 sm:p-4 text-foreground shadow-3 backdrop:bg-black/50">
                <div className="mb-2 flex items-center justify-between">
                    <h2 id="preferences" className="text-body font-semibold">{language} / {t.theme.label}</h2>
                    <button className="p-2" aria-label={close} onClick={() => settings.current?.close()}><X size={18} /></button>
                </div>
                <div className="flex flex-col items-start gap-3">
                    <LanguageSwitch />
                    <ThemeSwitch />
                </div>
            </dialog>
        </>
    );
};
