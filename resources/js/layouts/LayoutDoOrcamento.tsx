import { Link, usePage } from '@inertiajs/react';
import type { ReactNode } from 'react';
import { useT } from '@/i18n/useT';
import { useRotas } from '@/sections/useRotas';

/** Só o logo e a volta ao site: nada disputa a atenção com o formulário. */
export function LayoutDoOrcamento({ children }: { children: ReactNode }) {
    const { name } = usePage().props;
    const t = useT();
    const { inicio } = useRotas();

    return (
        <>
            <header className="border-b border-line">
                <div className="mx-auto flex max-w-site items-center justify-between gap-4 px-4 py-4 lg:px-12">
                    <Link href={inicio} className="flex min-h-11 items-center">
                        <img src="/brand/grs-wordmark.svg" alt={name} width={1957} height={606} className="h-7 w-auto" />
                    </Link>
                    <Link
                        href={inicio}
                        className="flex min-h-11 items-center gap-2 text-sm font-semibold tracking-wider text-ink-muted uppercase transition-colors duration-150 hover:text-ink motion-reduce:transition-none"
                    >
                        <span aria-hidden="true">←</span>
                        {t('orcamento.voltar_ao_site')}
                    </Link>
                </div>
            </header>
            <main>{children}</main>
        </>
    );
}
