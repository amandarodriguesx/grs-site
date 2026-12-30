import { usePage } from '@inertiajs/react';
import { useT } from '@/i18n/useT';
import { Metadados } from '@/layouts/Metadados';
import { SiteLayout } from '@/layouts/SiteLayout';

/** Guarda o lugar da política de privacidade. Sai na etapa 9. */
export default function Provisoria() {
    const { name } = usePage().props;
    const t = useT();
    const titulo = t('layout.footer.privacidade');

    return (
        <SiteLayout>
            <Metadados title={`${titulo} · ${name}`} />
            <div className="mx-auto max-w-site px-4 py-24 lg:px-12">
                <h1 className="display-xl">{titulo}</h1>
            </div>
        </SiteLayout>
    );
}
