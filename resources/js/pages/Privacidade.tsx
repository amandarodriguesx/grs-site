import { useT } from '@/i18n/useT';
import { Metadados } from '@/layouts/Metadados';
import { SiteLayout } from '@/layouts/SiteLayout';
import { PoliticaDePrivacidade } from '@/sections/PoliticaDePrivacidade';

export default function Privacidade() {
    const t = useT();

    return (
        <SiteLayout>
            <Metadados title={t('privacidade.meta.titulo')} description={t('privacidade.meta.descricao')} />
            <PoliticaDePrivacidade />
        </SiteLayout>
    );
}
