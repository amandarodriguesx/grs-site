import { usePage } from '@inertiajs/react';
import type { ReactNode } from 'react';
import { WhatsAppFab } from '@/components/ui/WhatsAppFab';
import { useT } from '@/i18n/useT';
import { Rodape } from '@/layouts/Rodape';
import { Topo } from '@/layouts/Topo';
import { registrarEvento } from '@/lib/analytics';
import { linkDoWhatsApp } from '@/lib/whatsapp';
import { ConviteFinal } from '@/sections/ConviteFinal';

type Props = {
    children: ReactNode;
    /** A página começa com uma foto que passa por trás do topo. */
    topoSobreFoto?: boolean;
};

/** Moldura das páginas do site: topo, conteúdo, convite ao orçamento, rodapé e WhatsApp. */
export function SiteLayout({ children, topoSobreFoto = false }: Props) {
    const { contato } = usePage().props;
    const t = useT();

    return (
        <>
            <a
                href="#conteudo"
                className="sr-only rounded-md bg-accent font-semibold text-on-accent focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-60 focus:px-4 focus:py-3"
            >
                {t('layout.nav.pular')}
            </a>
            <Topo sobreFoto={topoSobreFoto} />
            <main id="conteudo" tabIndex={-1} className="outline-none">
                {children}
            </main>
            <ConviteFinal />
            <Rodape />
            <WhatsAppFab
                href={linkDoWhatsApp(contato.whatsapp)}
                label={t('layout.cta.whatsapp')}
                onClick={() => registrarEvento('whatsapp_clicado', { origem: 'flutuante' })}
            />
        </>
    );
}
