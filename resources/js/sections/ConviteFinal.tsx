import { usePage } from '@inertiajs/react';
import { ButtonLink } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { WhatsApp } from '@/components/ui/icones';
import { useT } from '@/i18n/useT';
import { registrarEvento } from '@/lib/analytics';
import { linkDoWhatsApp } from '@/lib/whatsapp';
import { useRotas } from '@/sections/useRotas';

/** Convite ao orçamento, antes do rodapé de todas as páginas do site. */
export function ConviteFinal() {
    const { contato } = usePage().props;
    const t = useT();
    const rotas = useRotas();

    return (
        <section className="relative border-t-2 border-accent bg-surface shadow-glow-soft">
            <div className="mx-auto flex max-w-site flex-col items-start gap-8 px-4 py-14 lg:flex-row lg:items-center lg:justify-between lg:px-12 lg:py-20">
                <h2 className="display-lg">
                    {t('layout.cta_final.titulo_linha_1')}{' '}
                    <span className="block text-accent">{t('layout.cta_final.titulo_linha_2')}</span>
                </h2>
                <div className="flex flex-wrap gap-4">
                    <ButtonLink
                        href={rotas.orcamento}
                        arrow
                        onClick={() => registrarEvento('orcamento_clicado', { origem: 'convite' })}
                    >
                        {t('layout.cta.orcamento')}
                    </ButtonLink>
                    <ButtonLink
                        href={linkDoWhatsApp(contato.whatsapp)}
                        variant="outline"
                        external
                        onClick={() => registrarEvento('whatsapp_clicado', { origem: 'convite' })}
                    >
                        <span className="text-accent">
                            <Icon icon={WhatsApp} size="sm" />
                        </span>
                        {t('layout.cta.whatsapp')}
                    </ButtonLink>
                </div>
            </div>
        </section>
    );
}
