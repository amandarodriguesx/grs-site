import { usePage } from '@inertiajs/react';
import type { ReactNode } from 'react';
import { useT } from '@/i18n/useT';
import { registrarEvento } from '@/lib/analytics';
import { formatarWhatsApp, linkDoWhatsApp } from '@/lib/whatsapp';

const LINK = 'inline-flex min-h-11 items-center text-accent underline hover:text-accent-strong';

function Bloco({ titulo, texto, itens = [], children }: { titulo: string; texto: string; itens?: string[]; children?: ReactNode }) {
    return (
        <section className="flex flex-col gap-3">
            <h2 className="heading text-ink">{titulo}</h2>
            <p>{texto}</p>
            {itens.length > 0 && (
                <ul className="flex list-disc flex-col gap-2 pl-5 marker:text-accent">
                    {itens.map((item) => (
                        <li key={item}>{item}</li>
                    ))}
                </ul>
            )}
            {children}
        </section>
    );
}

/** O que o site faz de verdade com os dados. As regras estão em docs/04-seguranca.md. */
export function PoliticaDePrivacidade() {
    const { contato } = usePage().props;
    const t = useT();
    const simples = (chave: 'responsavel' | 'uso' | 'prazo' | 'cookies') => (
        <Bloco titulo={t(`privacidade.${chave}.titulo`)} texto={t(`privacidade.${chave}.texto`)} />
    );

    return (
        <article className="mx-auto max-w-site px-4 py-12 lg:px-12 lg:py-20">
            <div className="flex max-w-3xl flex-col gap-10 text-steel">
                <header className="flex flex-col gap-5">
                    <h1 className="display-xl text-ink">{t('privacidade.titulo')}</h1>
                    <p>{t('privacidade.introducao')}</p>
                    <p className="body-sm border-l-2 border-accent bg-surface px-4 py-3 text-ink">{t('privacidade.aviso')}</p>
                </header>
                {simples('responsavel')}
                <Bloco
                    titulo={t('privacidade.coleta.titulo')}
                    texto={t('privacidade.coleta.texto')}
                    itens={(['contato', 'obra', 'fotos', 'tecnicos'] as const).map((item) => t(`privacidade.coleta.itens.${item}`))}
                />
                {simples('uso')}
                <Bloco
                    titulo={t('privacidade.terceiros.titulo')}
                    texto={t('privacidade.terceiros.texto')}
                    itens={(['hospedagem', 'cloudflare', 'google', 'whatsapp'] as const).map((item) =>
                        t(`privacidade.terceiros.itens.${item}`),
                    )}
                />
                {simples('prazo')}
                {simples('cookies')}
                <Bloco
                    titulo={t('privacidade.direitos.titulo')}
                    texto={t('privacidade.direitos.texto')}
                    itens={(['ver', 'corrigir', 'apagar', 'retirar'] as const).map((item) => t(`privacidade.direitos.itens.${item}`))}
                >
                    <p className="flex flex-wrap items-center gap-x-4">
                        {t('privacidade.direitos.como_pedir')}
                        {contato.email ? (
                            <a href={`mailto:${contato.email}`} className={LINK}>
                                {contato.email}
                            </a>
                        ) : (
                            <span>{t('layout.footer.sem_email')}</span>
                        )}
                        {contato.whatsapp ? (
                            <a
                                href={linkDoWhatsApp(contato.whatsapp)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={LINK}
                                onClick={() => registrarEvento('whatsapp_clicado', { origem: 'privacidade' })}
                            >
                                {formatarWhatsApp(contato.whatsapp)}
                            </a>
                        ) : (
                            <span>{t('layout.footer.sem_whatsapp')}</span>
                        )}
                    </p>
                    <p>{t('privacidade.direitos.anpd')}</p>
                </Bloco>
            </div>
        </article>
    );
}
