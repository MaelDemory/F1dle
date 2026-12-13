import React, { useId } from 'react';
import { motion } from 'motion/react';
import { spring } from '../../lib/motion';
import { cn } from '../../lib/utils';

type SegmentedControlProps<T extends string> = {
    options: { value: T; label: string }[];
    value: T;
    /**
     * `element` is the segment that was clicked. Handlers that do not need it
     * simply ignore it; ThemeSwitch uses it to anchor its reveal animation.
     */
    onChange: (value: T, element: HTMLButtonElement) => void;
    className?: string;
};

export function SegmentedControl<T extends string>({ options, value, onChange, className }: SegmentedControlProps<T>) {
    const layoutId = useId();

    return (
        <div className={cn('inline-flex items-center gap-1 rounded-md border border-border bg-surface p-1 shadow-1', className)}>
            {options.map((option) => {
                const isActive = option.value === value;
                return (
                    <button
                        key={option.value}
                        type="button"
                        aria-pressed={isActive}
                        onClick={(event) => onChange(option.value, event.currentTarget)}
                        className={cn(
                            'relative rounded-sm px-3 py-2 sm:px-4 text-footnote font-semibold transition-colors',
                            isActive ? 'text-white' : 'text-secondary hover:text-foreground'
                        )}
                    >
                        {isActive && (
                            <motion.span
                                layoutId={layoutId}
                                transition={spring}
                                className="absolute inset-0 rounded-sm bg-asphalt shadow-1 dark:bg-accent"
                            />
                        )}
                        <span className="relative">{option.label}</span>
                    </button>
                );
            })}
        </div>
    );
}
