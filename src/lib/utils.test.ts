import { cn } from './utils';

test('Paddock button text keeps its contrast when a type size is applied', () => {
    expect(cn('text-accent-foreground', 'text-callout')).toBe('text-accent-foreground text-callout');
});
