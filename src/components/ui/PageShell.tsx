import React, { ReactNode } from 'react';
import { AppHeader } from '../AppHeader';
import { cn } from '../../lib/utils';

type PageShellProps = {
    width?: 'sm' | 'md' | 'lg' | 'xl';
    children: ReactNode;
    className?: string;
};

const widthClasses = {
    sm: 'max-w-lg',
    md: 'max-w-3xl',
    lg: 'max-w-5xl',
    xl: 'max-w-6xl',
};

export const PageShell = ({ width = 'lg', children, className }: PageShellProps) => (
    <div className="min-h-screen">
        <AppHeader />
        <main className={cn('mx-auto px-4 pb-10 pt-5 sm:px-6 sm:pt-8', widthClasses[width], className)}>
            {children}
        </main>
    </div>
);

type PageHeaderProps = {
    title: string;
    subtitle?: string;
    className?: string;
};

export const PageHeader = ({ title, subtitle, className }: PageHeaderProps) => (
    <header className={cn('mb-5 sm:mb-6', className)}>
        <h1 className="paddock-heading text-title1 text-foreground">{title}</h1>
        {subtitle && <p className="mt-2 text-sm sm:text-callout text-secondary">{subtitle}</p>}
    </header>
);
