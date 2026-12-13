import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useGameModes } from '../hooks/useGameModes';
import { AppHeader } from '../components/AppHeader';
import { useLanguage } from '../i18n/LanguageContext';
import './WelcomePage.css';

export const WelcomePage = () => {
    const { t } = useLanguage();

    const gameModes = useGameModes();

    return (
        <div className="min-h-screen">
            <AppHeader />
            <main className="paddock">
                <h1 className="paddock-banner">
                    <span className="sr-only">F1dle</span>
                    <span className="paddock-tagline">{t.welcome.tagline}</span>
                </h1>
                <section className="mx-auto max-w-7xl px-[4%] py-4 min-[540px]:pb-8 min-[540px]:pt-[22px]">
                    <h2 className="paddock-heading mb-3 text-2xl min-[540px]:mb-[17px] min-[540px]:text-[29px]">
                        {t.welcome.chooseMode}
                    </h2>
                    <div className="grid gap-2 min-[540px]:grid-cols-2 min-[540px]:gap-2.5 min-[715px]:grid-cols-3 min-[861px]:gap-3.5">
                        {gameModes.map(({ to, icon: Icon, title, description }) => (
                            <Link
                                key={to}
                                to={to}
                                className="paddock-mode group rounded-md border border-border bg-surface shadow-1 transition-colors hover:border-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                            >
                                <span className="paddock-icon" aria-hidden="true">
                                    <Icon className="skew-x-[13deg]" size={20} />
                                </span>
                                <h3 className="text-[21px] group-hover:text-accent min-[861px]:text-2xl">{title}</h3>
                                <ArrowRight className="text-accent" size={18} aria-hidden="true" />
                                <p className="self-start text-footnote text-secondary min-[861px]:text-sm">{description}</p>
                            </Link>
                        ))}
                    </div>
                </section>
            </main>
        </div>
    );
};
