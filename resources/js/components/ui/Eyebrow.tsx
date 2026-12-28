import type { ReactNode } from 'react';

type Props = {
    children: ReactNode;
    /** `light`: título de seção da home. `rule`: rótulo de contexto. `mark`: ficha técnica com //. */
    variant?: 'light' | 'rule' | 'mark';
};

export function Eyebrow({ children, variant = 'light' }: Props) {
    if (variant === 'light') {
        return (
            <p className="inline-flex items-center gap-3 text-sm font-semibold tracking-wider uppercase">
                {children}
                <span aria-hidden="true" className="h-0.5 w-10 bg-accent shadow-glow-line" />
            </p>
        );
    }

    return (
        <p className="label inline-flex items-center gap-2 text-ink-muted">
            {variant === 'rule' ? (
                <span aria-hidden="true" className="h-px w-6 bg-accent" />
            ) : (
                <span aria-hidden="true" className="text-accent">
                    {'//'}
                </span>
            )}
            {children}
        </p>
    );
}
