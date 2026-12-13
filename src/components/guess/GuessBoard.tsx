import React from 'react';
import { Card } from '../ui';
import { GuessRow } from '../../game/board';
import { GuessCell } from './GuessCell';

type GuessBoardProps<T> = {
    rows: GuessRow<T>[];
    columnLabels: string[];
};

/**
 * Parameters
 *   rows — newest-first guess rows. columnLabels — translated header labels.
 * What it does
 *   Lays out the board's headers and rows. The column count comes from the mode
 *   rather than a hard-coded `grid-cols-7`, which is what previously tied the
 *   board to a single seven-column game.
 * Output
 *   The result grid, horizontally scrollable on narrow viewports.
 */
export function GuessBoard<T>({ rows, columnLabels }: GuessBoardProps<T>) {
    const gridStyle = {
        gridTemplateColumns: `repeat(${columnLabels.length}, minmax(0, 1fr))`
    };

    return (
        <Card padding="none" className="overflow-hidden">
            <div className="overflow-x-auto">
                <div className="min-w-[700px]">
                    <div className="grid items-center gap-1.5 bg-asphalt px-3 py-3 sm:gap-2" style={gridStyle}>
                        {columnLabels.map((label) => (
                            <div
                                key={label}
                                className="text-center font-paddock text-base font-bold leading-tight text-white [overflow-wrap:anywhere]"
                            >
                                {label}
                            </div>
                        ))}
                    </div>

                    <div className="space-y-1.5 p-3 empty:hidden sm:space-y-2">
                        {rows.map((row) => (
                            <div key={row.id} className="grid gap-1.5 sm:gap-2" style={gridStyle}>
                                {row.tiles.map((tile, index) => (
                                    <GuessCell
                                        key={tile.key}
                                        tile={tile}
                                        index={index}
                                        animate={row.isLatest}
                                    />
                                ))}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </Card>
    );
}
