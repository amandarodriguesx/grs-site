import { usePage } from '@inertiajs/react';
import { Fragment } from 'react';
import { useT } from '@/i18n/useT';

/** Cada idioma escreve o próprio nome, seja qual for o da página. */
const NOMES = { 'pt-BR': ['PT', 'Português'], en: ['EN', 'English'] } as const;

export function SeletorDeIdioma() {
    const { idioma } = usePage().props;
    const t = useT();

    return (
        <nav aria-label={t('layout.nav.idioma')} className="-mx-3 label flex items-center text-ink-muted">
            {idioma.alternativas.map(({ tag, url }, indice) => (
                <Fragment key={tag}>
                    {indice > 0 && <span aria-hidden="true">/</span>}
                    {/* Link comum, e não do Inertia: a página recarrega e o <html lang> acompanha o idioma. */}
                    <a
                        href={url}
                        hrefLang={tag}
                        lang={tag}
                        aria-current={tag === idioma.atual ? 'true' : undefined}
                        className="flex min-h-11 min-w-11 items-center justify-center transition-colors duration-150 hover:text-accent aria-[current=true]:text-ink motion-reduce:transition-none"
                    >
                        {NOMES[tag][0]} <span className="sr-only">{NOMES[tag][1]}</span>
                    </a>
                </Fragment>
            ))}
        </nav>
    );
}
