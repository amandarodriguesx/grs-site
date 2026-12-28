import { Link } from '@inertiajs/react';
import type { ReactNode } from 'react';

type Props = {
    href: string;
    children: ReactNode;
    className?: string;
    atual?: boolean;
    onClick?: () => void;
};

/** Âncora da própria página rola pelo navegador; o resto é visita do Inertia. */
export function LinkDoSite({ href, children, className, atual = false, onClick }: Props) {
    const props = { href, className, onClick, 'aria-current': atual ? ('page' as const) : undefined };

    return href.startsWith('#') ? <a {...props}>{children}</a> : <Link {...props}>{children}</Link>;
}
