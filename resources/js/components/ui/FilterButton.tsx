import type { ReactNode } from 'react';

type Props = {
    children: ReactNode;
    active: boolean;
    onClick: () => void;
};

/** Botão de filtro. O ativo fica cheio, e `aria-pressed` diz o mesmo ao leitor de tela. */
export function FilterButton({ children, active, onClick }: Props) {
    return (
        <button
            type="button"
            aria-pressed={active}
            onClick={onClick}
            className="min-h-11 cursor-pointer rounded-md border-2 border-line-strong px-4 text-sm font-semibold tracking-wider text-ink uppercase transition-colors duration-150 hover:border-ink aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-on-accent motion-reduce:transition-none"
        >
            {children}
        </button>
    );
}
