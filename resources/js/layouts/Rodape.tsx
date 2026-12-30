import { Link, usePage } from '@inertiajs/react';
import type { LucideIcon } from 'lucide-react';
import { Mail, MapPin, Phone } from 'lucide-react';
import type { ReactNode } from 'react';
import { Icon } from '@/components/ui/Icon';
import { useT } from '@/i18n/useT';
import { SeletorDeIdioma } from '@/layouts/SeletorDeIdioma';
import { registrarEvento } from '@/lib/analytics';
import { formatarWhatsApp, linkDoWhatsApp } from '@/lib/whatsapp';
import { useRotas } from '@/sections/useRotas';

const LINK = 'flex min-h-11 items-center transition-colors duration-150 hover:text-accent motion-reduce:transition-none';

function Contato({ icon, children }: { icon: LucideIcon; children: ReactNode }) {
    return (
        <li className="flex min-h-11 items-center gap-3">
            <span className="text-accent">
                <Icon icon={icon} />
            </span>
            {children}
        </li>
    );
}

/** As redes sociais entram quando o cliente confirmar quais existem (docs/09-decisoes-em-aberto.md). */
export function Rodape() {
    const { contato } = usePage().props;
    const t = useT();
    const rotas = useRotas();

    return (
        <footer id="contato" className="border-t border-line bg-bg-deep">
            <div className="mx-auto flex max-w-site flex-col items-start gap-6 px-4 py-8 lg:flex-row lg:items-center lg:justify-between lg:px-12">
                <img src="/brand/grs-logo.svg" alt="GRS Indústria Metalúrgica" width={2490} height={878} className="h-auto w-44" />
                <ul className="body-sm flex flex-wrap items-center gap-x-7 gap-y-2">
                    <Contato icon={Phone}>
                        {contato.whatsapp ? (
                            <a
                                href={linkDoWhatsApp(contato.whatsapp)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={LINK}
                                onClick={() => registrarEvento('whatsapp_clicado', { origem: 'rodape' })}
                            >
                                {formatarWhatsApp(contato.whatsapp)}
                            </a>
                        ) : (
                            t('layout.footer.sem_whatsapp')
                        )}
                    </Contato>
                    <Contato icon={Mail}>
                        {contato.email ? (
                            <a href={`mailto:${contato.email}`} className={LINK}>
                                {contato.email}
                            </a>
                        ) : (
                            t('layout.footer.sem_email')
                        )}
                    </Contato>
                    <Contato icon={MapPin}>{t('layout.footer.regiao')}</Contato>
                </ul>
            </div>

            {/* O espaço embaixo deixa o WhatsApp flutuante longe do texto. */}
            <div className="border-t border-surface pb-20 lg:pb-24 xl:pb-0">
                <div className="mx-auto flex max-w-site flex-wrap items-center justify-between gap-x-6 px-4 py-2 text-sm text-ink-muted lg:px-12">
                    <p className="flex flex-wrap items-center gap-x-2">
                        {t('layout.footer.direitos', { ano: new Date().getFullYear() })}
                        <span aria-hidden="true" className="hidden sm:inline">
                            ·
                        </span>
                        <Link href={rotas.privacidade} className={`${LINK} underline`}>
                            {t('layout.footer.privacidade')}
                        </Link>
                    </p>
                    <SeletorDeIdioma />
                </div>
            </div>
        </footer>
    );
}
