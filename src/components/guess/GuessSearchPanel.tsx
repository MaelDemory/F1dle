import React, { FormEvent, ReactNode } from 'react';
import { Button, Card, SearchField, SuggestionShell } from '../ui';
import { MAX_ATTEMPTS } from '../../game/timings';
import { GuessStatus, GuessStatusLine } from './GuessStatusLine';

type GuessSearchPanelProps<T> = {
    value: string;
    onValueChange: (value: string) => void;
    suggestions: T[];
    onSuggestionsFetchRequested: (params: { value: string }) => void;
    onSuggestionsClearRequested: () => void;
    onSuggestionSelected: (item: T) => void;
    onSubmit: () => void;
    getFullName: (item: T) => string;
    getSuggestionSubtitle: (item: T) => string;
    renderSuggestionBadge?: (item: T) => ReactNode;
    guessCount: number;
    isComplete: boolean;
    canSubmit: boolean;
    status: GuessStatus | null;
    labels: {
        panel: string;
        heading: string;
        findDriver: string;
        placeholder: string;
        guess: string;
        newRound: string;
        attempts: string;
    };
    onNewRound: () => void;
};

/**
 * Parameters
 *   The controlled input state, the autocomplete callbacks, the mode's display
 *   accessors, the round's progress, and pre-translated labels.
 * What it does
 *   Renders the search panel: attempt counter, autocomplete field, action
 *   buttons and the status line. It holds no game state of its own — every
 *   decision arrives as a prop, which is what makes it reusable across modes.
 * Output
 *   The search card.
 */
export function GuessSearchPanel<T>({
    value,
    onValueChange,
    suggestions,
    onSuggestionsFetchRequested,
    onSuggestionsClearRequested,
    onSuggestionSelected,
    onSubmit,
    getFullName,
    getSuggestionSubtitle,
    renderSuggestionBadge,
    guessCount,
    isComplete,
    canSubmit,
    status,
    labels,
    onNewRound
}: GuessSearchPanelProps<T>) {
    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        onSubmit();
    };

    const renderSuggestion = (suggestion: T) => (
        <SuggestionShell>
            <div className="min-w-0">
                <p className="truncate text-callout font-semibold text-foreground">
                    {getFullName(suggestion)}
                </p>
                <p className="mt-0.5 text-caption text-tertiary">
                    {getSuggestionSubtitle(suggestion)}
                </p>
            </div>
            {renderSuggestionBadge?.(suggestion)}
        </SuggestionShell>
    );

    return (
        <Card className="relative z-10">
            <div className="mb-4 flex items-center justify-between gap-3">
                <div>
                    <p className="sr-only">{labels.panel}</p>
                    <h2 className="text-title2 text-foreground">{labels.heading}</h2>
                </div>
                <div className="flex shrink-0 flex-col items-center gap-1 sm:flex-row sm:gap-3">
                    <p className="text-caption font-semibold uppercase tracking-wide text-secondary">
                        {labels.attempts}
                    </p>
                    <p className="mr-1 -skew-x-[13deg] rounded-[5px] bg-accent px-3 py-1 font-paddock text-xl font-bold text-accent-foreground">
                        <span className="block skew-x-[13deg]">{guessCount}/{MAX_ATTEMPTS}</span>
                    </p>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="grid gap-3 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
                <label htmlFor="search" className="sr-only">{labels.findDriver}</label>
                <SearchField
                    suggestions={suggestions}
                    onSuggestionsFetchRequested={onSuggestionsFetchRequested}
                    onSuggestionsClearRequested={onSuggestionsClearRequested}
                    onSuggestionSelected={(event: React.FormEvent<any>, data: { suggestion: T }) => {
                        event.preventDefault();
                        onSuggestionSelected(data.suggestion);
                    }}
                    getSuggestionValue={getFullName}
                    renderSuggestion={renderSuggestion}
                    inputProps={{
                        id: 'search',
                        placeholder: labels.placeholder,
                        value,
                        onChange: (_event: any, { newValue }: { newValue: string }) => onValueChange(newValue),
                        disabled: isComplete
                    }}
                />

                <div className="flex flex-wrap items-center justify-center gap-2">
                    <Button type="submit" className="flex-1 md:flex-none" disabled={!canSubmit}>
                        {labels.guess}
                    </Button>
                    <Button type="button" variant="ghost" onClick={onNewRound}>
                        {labels.newRound}
                    </Button>
                </div>
            </form>

            <GuessStatusLine status={status} />
        </Card>
    );
}
