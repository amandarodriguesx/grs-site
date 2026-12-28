import type { ButtonHTMLAttributes } from 'react';

/** Variante primária de design/components/Button.md. As outras três entram na fase 1. */
export function Button({ type = 'button', ...props }: Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'style'>) {
    return (
        <button
            type={type}
            className="body-sm inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-md bg-accent px-6 py-4 leading-none font-semibold tracking-wider text-on-accent uppercase transition duration-150 hover:bg-accent-strong hover:shadow-glow-accent motion-reduce:transition-none"
            {...props}
        />
    );
}
