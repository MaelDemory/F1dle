import { fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { LanguageProvider } from '../i18n/LanguageContext';
import { ThemeProvider } from '../theme/ThemeContext';
import { WelcomePage } from './WelcomePage';

const renderWelcomePage = () => {
    localStorage.setItem('f1dle-language', 'fr');
    render(
        <ThemeProvider>
            <LanguageProvider>
                <MemoryRouter>
                    <WelcomePage />
                </MemoryRouter>
            </LanguageProvider>
        </ThemeProvider>
    );
};

test('each French game card links to its own game', () => {
    renderWelcomePage();
    const games = within(screen.getByRole('main'));
    const routes = {
        'Classique': '/game',
        'Par écuries': '/guess-by-teams',
        'Grille des pilotes': '/fill-the-grid',
        'Plus ou moins': '/higher-lower',
        'Constructeurs': '/constructor-grid',
        'Connexions': '/connections'
    };

    for (const [title, route] of Object.entries(routes)) {
        expect(games.getByRole('link', { name: new RegExp(title, 'i') })).toHaveAttribute('href', route);
    }
});

test('help opens the rules in a dialog', () => {
    renderWelcomePage();
    fireEvent.click(screen.getByRole('button', { name: 'Aide' }));
    expect(screen.getByRole('dialog')).toHaveTextContent('Comment fonctionne le jeu');
});
