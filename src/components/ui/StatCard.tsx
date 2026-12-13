import React, { ReactNode } from 'react';
import { cn } from '../../lib/utils';

type StatCardProps = {
    icon?: ReactNode;
    label: string;
    value: ReactNode;
    sublabel?: string;
    tone?: 'neutral' | 'accent' | 'success' | 'warning' | 'danger';
    className?: string;
};

const iconTones = {
    neutral: 'bg-asphalt text-white',
    accent: 'bg-accent/10 text-accent',
    success: 'bg-success/10 text-success',
    warning: 'bg-warning/10 text-warning',
    danger: 'bg-danger/10 text-danger',
};

export const StatCard = ({ icon, label, value, sublabel, tone = 'neutral', className }: StatCardProps) => (
    <div className={cn('flex items-start gap-2.5 sm:items-center rounded-md border border-border bg-surface px-1.5 py-2.5 min-[360px]:px-2.5 sm:gap-3 sm:p-4 shadow-1', className)}>
        {icon && (
            <div className={cn('hidden sm:flex h-8 w-8 shrink-0 -skew-x-[13deg] items-center justify-center rounded-[5px] [&>svg]:skew-x-[13deg]', iconTones[tone])}>
                {icon}
            </div>
        )}
        <div className="flex min-w-0 flex-col self-stretch justify-between">
            <p className="text-caption leading-tight font-medium text-secondary [overflow-wrap:anywhere]">{label}</p>
            <p className="mt-0.5 tabular-nums text-title2 text-foreground">{value}</p>
            {sublabel && <p className="mt-0.5 text-caption text-tertiary">{sublabel}</p>}
        </div>
    </div>
);
