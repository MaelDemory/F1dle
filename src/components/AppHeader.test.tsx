import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { LanguageProvider } from '../i18n/LanguageContext';
import { ThemeProvider } from '../theme/ThemeContext';
import { AppHeader } from './AppHeader';

const renderHeader = (path: string) => {
    localStorage.setItem('f1dle-language', 'fr');
    render(
        <ThemeProvider>
            <LanguageProvider>
                <MemoryRouter initialEntries={[path]}>
                    <AppHeader />
                </MemoryRouter>
            </LanguageProvider>
        </ThemeProvider>
    );
};

test('the active navigation link follows the route back to the game selection', () => {
    renderHeader('/');
    const link = (name: string) => screen.getByRole('link', { name });

    expect(link('Jouer')).toHaveAttribute('aria-current', 'page');
    fireEvent.click(link('Pilotes'));
    expect(link('Pilotes')).toHaveAttribute('aria-current', 'page');
    expect(link('Jouer')).not.toHaveAttribute('aria-current');
    fireEvent.click(link('Résultats'));
    expect(link('Résultats')).toHaveAttribute('aria-current', 'page');
    expect(link('Pilotes')).not.toHaveAttribute('aria-current');
    fireEvent.click(link('Accueil'));
    expect(link('Jouer')).toHaveAttribute('aria-current', 'page');
});

test('within a game, Jouer stays active and Escape dismisses the six game links', async () => {
    renderHeader('/connections');
    expect(screen.getByRole('link', { name: 'Jouer' })).toHaveAttribute('aria-current', 'location');
    const switcher = screen.getByRole('button', { name: 'Modes de jeu' });
    expect(screen.queryByRole('link', { name: 'Classique' })).not.toBeInTheDocument();

    fireEvent.click(switcher);
    expect(screen.getByRole('link', { name: 'Classique' })).toHaveAttribute('href', '/game');
    const routes = screen.getAllByRole('link').map(link => link.getAttribute('href'));
    expect(routes).toEqual(expect.arrayContaining([
        '/game', '/guess-by-teams', '/fill-the-grid', '/higher-lower', '/constructor-grid', '/connections'
    ]));
    fireEvent.keyDown(switcher, { key: 'Escape' });
    await waitFor(() => expect(screen.queryByRole('link', { name: 'Classique' })).not.toBeInTheDocument());
});
