import { drawDuel, Duel, DuelDriver, level } from './higherLower';

const driver = (n: number, lastSeason = 2026): DuelDriver => ({
    driverId: String(n), givenName: 'Test', familyName: String(n), nationality: 'Italian',
    firstSeason: lastSeason - 3, lastSeason, wins: n, podiums: n * 2, poles: n + 1, entries: 100 + n,
});

describe('Higher / Lower', () => {
    beforeEach(() => {
        jest.spyOn(Math, 'random').mockReturnValue(0.5);
    });
    afterEach(() => { jest.restoreAllMocks(); });

    it('advances difficulty at 4, 8, 13 and 20 correct answers', () => {
        expect([0, 3, 4, 7, 8, 12, 13, 19, 20, 100].map(level)).toEqual([0, 0, 1, 1, 2, 2, 3, 3, 4, 4]);
    });

    it('filters by last season, including 2000 and using the latest available grid', () => {
        const pool = [driver(1, 1999), driver(2, 2000), driver(3, 2024)];
        expect(drawDuel(pool, 'wins', 'current', 0)).toBeNull();
        const modern = drawDuel(pool, 'wins', 'modern', 0)!;
        expect([modern.left, modern.right]).toEqual(expect.arrayContaining(pool.slice(1)));
        expect(drawDuel([...pool, driver(4, 2024)], 'wins', 'current', 0)).not.toBeNull();
        expect(drawDuel(pool.slice(0, 2), 'wins', 'all', 0)).not.toBeNull();
    });

    it('never offers an equal comparison or a duel with one driver', () => {
        expect(drawDuel([], 'wins', 'all', 0)).toBeNull();
        expect(drawDuel([driver(1)], 'mixed', 'all', 0)).toBeNull();
        const pool = [driver(1), { ...driver(2), wins: 1 }];
        expect(drawDuel(pool, 'wins', 'all', 0)).toBeNull();
        expect(drawDuel(pool, 'mixed', 'all', 0)?.stat).toMatch(/^(poles|podiums|entries)$/);
    });

    it('carries the revealed driver forward, skips recent opponents and rotates mixed stats', () => {
        const [left, right, older, fresh] = [1, 2, 3, 4].map(n => driver(n));
        const previous: Duel = { left, right, stat: 'poles' };
        const next = drawDuel([left, right, older, fresh], 'mixed', 'all', 2, previous, [older.driverId, left.driverId]);
        expect(next).toMatchObject({ left: right, right: fresh });
        expect(next?.stat).not.toBe('poles');
    });

    it('narrows the gap at high streaks without switching the chosen category', () => {
        const pool = Array.from({ length: 30 }, (_, i) => driver(i + 1));
        const previous: Duel = { left: pool[0], right: pool[14], stat: 'entries' };
        const gap = (streak: number) => {
            const duel = drawDuel(pool, 'entries', 'all', streak, previous)!;
            expect(duel.stat).toBe('entries');
            return Math.abs(duel.left.entries - duel.right.entries);
        };
        expect(gap(20)).toBeLessThan(gap(1));
    });
});
