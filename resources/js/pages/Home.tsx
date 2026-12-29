import { useT } from '@/i18n/useT';
import { Metadados } from '@/layouts/Metadados';
import { SiteLayout } from '@/layouts/SiteLayout';
import { Hero } from '@/sections/Hero';
import { ServicosGrid } from '@/sections/ServicosGrid';
import type { Servico } from '@/types/servico';

export default function Home({ servicos }: { servicos: Servico[] }) {
    const t = useT();

    return (
        <SiteLayout topoSobreFoto>
            <Metadados title={t('home.meta.titulo')} description={t('home.meta.descricao')} />
            <Hero />
            <ServicosGrid servicos={servicos} />
            {/* Lugar das seções da etapa 5, para os links do menu já terem destino. */}
            {(['empresa', 'projetos'] as const).map((secao) => (
                <section key={secao} id={secao === 'empresa' ? 'sobre' : secao} className="border-t border-line">
                    <div className="mx-auto min-h-96 max-w-site px-4 py-24 lg:px-12">
                        <h2 className="display-lg">{t(`layout.nav.${secao}`)}</h2>
                    </div>
                </section>
            ))}
        </SiteLayout>
    );
}
