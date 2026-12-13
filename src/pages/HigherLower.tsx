import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDown, ArrowRight, ArrowUp, Flag, Medal, Shuffle, Timer, Trophy, Zap } from 'lucide-react';
import { fetchDuelDrivers } from '../api/f1dleApi';
import { Button, Card, ErrorState, LoadingState, PageHeader, PageShell } from '../components/ui';
import { Category, drawDuel, Duel, DuelDriver, Era, level } from '../game/higherLower';
import { useLanguage } from '../i18n/LanguageContext';
import { springBouncy } from '../lib/motion';
import { cn } from '../lib/utils';

const categories = { wins: Trophy, podiums: Medal, poles: Timer, entries: Flag, mixed: Shuffle };
const eras: Era[] = ['current', 'modern', 'all'];
const choice = (active: boolean) => cn(
    'rounded-md border px-1 py-3 text-sm font-semibold transition-colors hover:border-accent focus-visible:ring-2 focus-visible:ring-accent',
    active ? 'border-accent bg-accent/10 text-accent' : 'border-border bg-surface'
);

function readBest(key: string) {
    try { return Number(localStorage.getItem(key)) || 0; } catch { return 0; }
}

export const HigherLower = () => {
    const { t } = useLanguage();
    const text = t.higherLower;
    const [drivers, setDrivers] = useState<DuelDriver[]>();
    const [category, setCategory] = useState<Category>('wins');
    const [era, setEra] = useState<Era>('current');
    const [duel, setDuel] = useState<Duel | null>(null);
    const [recent, setRecent] = useState<string[]>([]);
    const [streak, setStreak] = useState(0);
    const [result, setResult] = useState<'correct' | 'wrong' | null>(null);
    const [unavailable, setUnavailable] = useState(false);
    const key = `f1dle-higher-lower-best:${category}:${era}`;
    const best = readBest(key);

    useEffect(() => {
        fetchDuelDrivers().then(setDrivers).catch(() => setDrivers([]));
    }, []);

    useEffect(() => {
        if (!duel || !drivers || result !== 'correct') return;
        const timer = window.setTimeout(() => {
            const next = drawDuel(drivers, category, era, streak, duel, recent);
            setRecent([...recent.slice(-4), duel.left.driverId]);
            setDuel(next);
            setResult(null);
        }, 1500);
        return () => window.clearTimeout(timer);
    }, [duel, drivers, category, era, streak, recent, result]);

    const start = () => {
        const first = drawDuel(drivers ?? [], category, era, 0);
        setUnavailable(!first);
        setRecent([]);
        setStreak(0);
        setResult(null);
        setDuel(first);
    };

    const guess = (higher: boolean) => {
        if (!duel || result) return;
        const { left, right, stat } = duel;
        if (higher !== (right[stat] > left[stat])) {
            setResult('wrong');
            return;
        }
        setResult('correct');
        setStreak(streak + 1);
        if (streak >= best) {
            try { localStorage.setItem(key, String(streak + 1)); } catch {}
        }
    };

    const record = <span className="inline-flex items-center gap-2"><Trophy size={16} />{text.bestStreak} <b>{best}</b></span>;
    const difficulty = level(streak - Number(result === 'correct'));

    return (
        <PageShell width="md">
            <PageHeader title={t.welcome.higherLowerTitle} subtitle={!duel ? text.title : undefined} />
            {!drivers ? <LoadingState label={text.loading} /> : !drivers.length ? (
                <ErrorState title={text.unavailable} retryLabel={t.common.retry} onRetry={() => window.location.reload()} />
            ) : !duel ? (
                <Card className="space-y-6">
                    <fieldset>
                        <legend className="mb-3 text-title2">{text.category}</legend>
                        <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
                            {(Object.keys(categories) as Category[]).map(id => {
                                const Icon = categories[id];
                                return (
                                    <button key={id} aria-pressed={category === id}
                                        className={cn(choice(category === id), 'flex items-center justify-center gap-2 sm:flex-col sm:py-5', id === 'mixed' && 'col-span-2 sm:col-span-1')}
                                        onClick={() => { setCategory(id); setUnavailable(false); }}>
                                        <Icon size={21} />{text.stats[id]}
                                    </button>
                                );
                            })}
                        </div>
                        {category === 'mixed' && <p className="mt-2 text-sm text-secondary">{text.mixedHint}</p>}
                    </fieldset>
                    <fieldset>
                        <legend className="mb-3 text-title2">{text.era}</legend>
                        <div className="grid grid-cols-3 gap-2">
                            {eras.map(id => (
                                <button key={id} aria-pressed={era === id} className={choice(era === id)}
                                    onClick={() => { setEra(id); setUnavailable(false); }}>
                                    {text.eras[id]}
                                </button>
                            ))}
                        </div>
                    </fieldset>
                    {unavailable && <p role="alert" className="text-danger">{text.unavailable}</p>}
                    <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">
                        {record}
                        <Button size="lg" className="w-full sm:w-auto" onClick={start}>{text.start}<ArrowRight size={18} /></Button>
                    </div>
                </Card>
            ) : (
                <>
                    <div className="flex items-center justify-between gap-1 rounded-md bg-asphalt px-3 py-3 text-xs text-white sm:px-5 sm:text-base">
                        <span className="inline-flex items-center gap-1"><Zap size={16} />{text.streak} <b>{streak}</b></span>
                        <span className="flex items-center gap-2">
                            <span aria-hidden="true" className="hidden gap-1 sm:flex">
                                {text.levels.map((name, i) => <span key={name} className={cn('h-3 w-1.5 -skew-x-[18deg]', i <= difficulty ? 'bg-accent' : 'bg-white/30')} />)}
                            </span>
                            {text.levels[difficulty]}
                        </span>
                        {record}
                    </div>
                    <section className="my-5 text-center" aria-live="polite">
                        <p className="text-footnote text-secondary">{text.eras[era]} · {text.category}</p>
                        <h2 className="mb-4 text-title1">{text.stats[duel.stat]}</h2>
                        <div className="relative grid grid-cols-2 gap-3 sm:gap-5">
                            {[duel.left, duel.right].map(driver => {
                                const right = driver === duel.right;
                                const visible = !right || result;
                                return (
                                    <Card key={driver.driverId} padding="none" className="flex min-w-0 flex-col px-2 py-5 sm:p-7"
                                        tone={right && result ? result === 'correct' ? 'success' : 'danger' : 'neutral'}>
                                        <p className="text-sm text-secondary">{driver.givenName}</p>
                                        <h3 className="mb-1 flex-1 break-words text-title2 sm:text-title1">{driver.familyName}</h3>
                                        <p className="text-xs tabular-nums text-secondary">{driver.firstSeason}–{driver.lastSeason}</p>
                                        <motion.p key={String(visible)} initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
                                            transition={springBouncy} className="mt-4 font-paddock text-5xl font-bold tabular-nums sm:text-6xl">
                                            {visible ? driver[duel.stat] : '?'}
                                        </motion.p>
                                    </Card>
                                );
                            })}
                            <span aria-hidden="true" className="paddock-icon absolute inset-0 m-auto font-paddock font-bold"><span className="skew-x-[13deg]">VS</span></span>
                        </div>
                        <p className="mt-5 text-callout font-semibold">
                            {result ? `${result === 'correct' ? text.correct : text.gameOver} · ${duel.right[duel.stat]} ${duel.right[duel.stat] > duel.left[duel.stat] ? '>' : '<'} ${duel.left[duel.stat]}`
                                : text.question(duel.right.familyName, duel.left[duel.stat])}
                        </p>
                    </section>
                    {result === 'wrong' ? (
                        <Button size="lg" className="w-full" onClick={start}>{t.common.playAgain}</Button>
                    ) : (
                        <div className="grid grid-cols-2 gap-3 sm:gap-5">
                            <Button size="lg" onClick={() => guess(true)} disabled={!!result}><ArrowUp size={20} />{text.higher}</Button>
                            <Button size="lg" variant="secondary" onClick={() => guess(false)} disabled={!!result}><ArrowDown size={20} />{text.lower}</Button>
                        </div>
                    )}
                    <Button variant="ghost" className="mx-auto mt-3 flex" onClick={() => setDuel(null)}>{text.settings}</Button>
                </>
            )}
        </PageShell>
    );
};
