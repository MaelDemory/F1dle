export type DuelDriver = {
    driverId: string;
    givenName: string;
    familyName: string;
    nationality: string;
    firstSeason: number;
    lastSeason: number;
    wins: number;
    podiums: number;
    poles: number;
    entries: number;
};

const stats = ['wins', 'podiums', 'poles', 'entries'] as const;
export type Stat = typeof stats[number];
export type Category = Stat | 'mixed';
export type Era = 'current' | 'modern' | 'all';
export type Duel = { left: DuelDriver; right: DuelDriver; stat: Stat };

export const level = (streak: number): number =>
    [4, 8, 13, 20].filter(threshold => streak >= threshold).length;

const pick = <T>(items: T[]): T => items[Math.floor(Math.random() * items.length)];

const prefer = <T>(items: T[], test: (item: T) => boolean): T[] => {
    const matches = items.filter(test);
    return matches.length ? matches : items;
};

export function drawDuel(
    drivers: DuelDriver[],
    category: Category,
    era: Era,
    streak: number,
    previous?: Duel,
    recent: string[] = [],
): Duel | null {
    const latest = Math.max(...drivers.map(driver => driver.lastSeason));
    const since = era === 'current' ? latest : era === 'modern' ? 2000 : 1950;
    const pool = drivers.filter(driver => driver.lastSeason >= since);
    if (pool.length < 2) return null;

    const available = stats.filter(stat =>
        (category === 'mixed' || category === stat) &&
        pool.some(driver => driver[stat] !== pool[0][stat])
    );
    if (!available.length) return null;

    const options = prefer(available, stat => stat !== previous?.stat);
    const stat = pick(prefer(options, key => !previous || previous.right[key] > 0));
    const known = (driver: DuelDriver) => driver.wins > 0 || driver.entries >= 80;
    const positive = (driver: DuelDriver) => driver[stat] > 0;
    const left = previous?.right ?? pick(prefer(prefer(pool, positive), known));

    const candidates = pool.filter(driver => driver.driverId !== left.driverId && driver[stat] !== left[stat]);
    if (!candidates.length) return null;
    const fresh = prefer(prefer(candidates, positive), driver =>
        driver.driverId !== previous?.left.driverId && !recent.includes(driver.driverId)
    );

    const difficulty = level(streak);
    const opponents = difficulty < 2 ? prefer(fresh, known) : fresh;
    const gap = (driver: DuelDriver) => Math.abs(driver[stat] - left[stat]);
    opponents.sort((a, b) => gap(a) - gap(b));

    const start = Math.floor(opponents.length * [0.55, 0.3, 0.1, 0, 0][difficulty]);
    const end = Math.ceil(opponents.length * [1, 0.65, 0.35, 0.15, 0.04][difficulty]);
    const right = pick(opponents.slice(start, end));
    return { left, right, stat };
}
