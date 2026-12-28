import { Link } from '@inertiajs/react';
import type { ButtonHTMLAttributes, ReactNode } from 'react';

const BASE =
    'group/btn body-sm inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-md border-2 py-3 leading-none font-semibold tracking-wider uppercase transition duration-150 motion-reduce:transition-none';

const VARIANTES = {
    primary: 'border-accent bg-accent px-6 text-on-accent shadow-glow-accent hover:border-accent-strong hover:bg-accent-strong',
    outline: 'border-accent px-6 text-ink hover:shadow-glow-accent',
    secondary: 'border-line-strong px-6 text-ink hover:border-ink',
    ghost: 'border-transparent text-ink hover:text-accent',
};

export type Variante = keyof typeof VARIANTES;

type Aparencia = {
    children: ReactNode;
    variant?: Variante;
    /** Mostra a seta → depois do texto. */
    arrow?: boolean;
};

function Conteudo({ children, variant = 'primary', arrow = false }: Aparencia) {
    return (
        <>
            {children}
            {arrow && (
                <span
                    aria-hidden="true"
                    className={`transition-transform duration-150 group-hover/btn:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover/btn:translate-x-0 ${variant === 'primary' ? '' : 'text-accent'}`}
                >
                    →
                </span>
            )}
        </>
    );
}

type ButtonProps = Aparencia & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'style' | 'children'>;

/** Quando usar cada variante: design/components/Button.md. */
export function Button({ children, variant = 'primary', arrow, type = 'button', ...props }: ButtonProps) {
    return (
        <button type={type} className={`${BASE} ${VARIANTES[variant]}`} {...props}>
            <Conteudo variant={variant} arrow={arrow}>
                {children}
            </Conteudo>
        </button>
    );
}

type ButtonLinkProps = Aparencia & {
    href: string;
    /** Abre outro site, como o WhatsApp, em nova aba. */
    external?: boolean;
    onClick?: () => void;
};

export function ButtonLink({ children, variant = 'primary', arrow, href, external = false, onClick }: ButtonLinkProps) {
    const className = `${BASE} ${VARIANTES[variant]}`;
    const conteudo = (
        <Conteudo variant={variant} arrow={arrow}>
            {children}
        </Conteudo>
    );

    if (external) {
        return (
            <a href={href} target="_blank" rel="noopener noreferrer" className={className} onClick={onClick}>
                {conteudo}
            </a>
        );
    }

    // Âncora da própria página: o navegador rola sozinho, sem visita do Inertia.
    if (href.startsWith('#')) {
        return (
            <a href={href} className={className} onClick={onClick}>
                {conteudo}
            </a>
        );
    }

    return (
        <Link href={href} className={className} onClick={onClick}>
            {conteudo}
        </Link>
    );
}
