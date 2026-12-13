import React from 'react';
import { AlertTriangle } from 'lucide-react';
import { Card } from './Card';
import { Button } from './Button';

type ErrorStateProps = {
    title: string;
    message?: string;
    retryLabel?: string;
    onRetry?: () => void;
};

export const ErrorState = ({ title, message, retryLabel, onRetry }: ErrorStateProps) => (
    <Card role="alert" className="flex items-start gap-4">
        <span className="paddock-icon shrink-0" aria-hidden="true">
            <AlertTriangle size={19} className="skew-x-[13deg]" />
        </span>
        <div>
            <p className="text-title2 text-foreground">{title}</p>
            {message && <p className="mt-2 text-sm text-secondary">{message}</p>}
            {onRetry && retryLabel && (
                <Button size="sm" className="mt-4" onClick={onRetry}>
                    {retryLabel}
                </Button>
            )}
        </div>
    </Card>
);
