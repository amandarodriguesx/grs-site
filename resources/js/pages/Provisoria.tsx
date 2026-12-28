import { usePage } from '@inertiajs/react';
import { useT } from '@/i18n/useT';
import { Metadados } from '@/layouts/Metadados';
import { SiteLayout } from '@/layouts/SiteLayout';

type Props = {
    pagina: 'orcamento' | 'privacidade';
};

/** Guarda o lugar das páginas que a fase 1 ainda não fez. Sai na etapa 9. */
export default function Provisoria({ pagina }: Props) {
    const { name } = usePage().props;
    const t = useT();
    const titulo = pagina === 'orcamento' ? t('layout.cta.orcamento') : t('layout.footer.privacidade');

    return (
        <SiteLayout>
            <Metadados title={`${titulo} · ${name}`} />
            <div className="mx-auto max-w-site px-4 py-24 lg:px-12">
                <h1 className="display-xl">{titulo}</h1>
            </div>
        </SiteLayout>
    );
}
