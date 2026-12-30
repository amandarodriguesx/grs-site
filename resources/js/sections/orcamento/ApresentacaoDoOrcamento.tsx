import { usePage } from '@inertiajs/react';
import type { LucideIcon } from 'lucide-react';
import { Clock, MapPin } from 'lucide-react';
import type { ReactNode } from 'react';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Icon } from '@/components/ui/Icon';
import { WhatsApp } from '@/components/ui/icones';
import { useT } from '@/i18n/useT';
import { registrarEvento } from '@/lib/analytics';
import { linkDoWhatsApp } from '@/lib/whatsapp';

function Item({ icon, children }: { icon: LucideIcon; children: ReactNode }) {
    return (
        <li className="flex items-center gap-3">
            <span className="text-steel">
                <Icon icon={icon} size="sm" />
            </span>
            {children}
        </li>
    );
}

export function ApresentacaoDoOrcamento() {
    const { contato } = usePage().props;
    const t = useT();

    return (
        <div className="flex flex-col items-start gap-5">
            <Eyebrow variant="rule">{t('orcamento.rotulo')}</Eyebrow>
            <h1 className="display-2xl">{t('orcamento.titulo')}</h1>
            <p className="max-w-md text-ink-muted">{t('orcamento.texto')}</p>
            {/* No celular, o formulário vem logo depois do título, como no mockup. */}
            <ul className="mt-3 hidden flex-col gap-2 lg:flex">
                <Item icon={Clock}>{t('orcamento.prazo_resposta')}</Item>
                <Item icon={MapPin}>{t('orcamento.regiao')}</Item>
                <Item icon={WhatsApp}>
                    <span>
                        {t('orcamento.prefere_conversar')}{' '}
                        <a
                            href={linkDoWhatsApp(contato.whatsapp)}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => registrarEvento('whatsapp_clicado', { origem: 'orcamento' })}
                            className="inline-flex min-h-11 items-center text-accent underline hover:text-accent-strong"
                        >
                            {t('orcamento.fale_no_whatsapp')}
                        </a>
                    </span>
                </Item>
            </ul>
        </div>
    );
}
