import { clsx, type ClassValue } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

const twMerge = extendTailwindMerge({
    extend: {
        classGroups: {
            'font-size': [{ text: ['display', 'title1', 'title2', 'title3', 'body', 'callout', 'footnote', 'caption'] }]
        }
    }
});

/**
 * cn
 * Parameters
 *   inputs: class values (strings, arrays, conditionals)
 * What it does
 *   Merges class names with clsx then resolves Tailwind conflicts with tailwind-merge.
 * Output
 *   A single merged class string.
 */
export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}
