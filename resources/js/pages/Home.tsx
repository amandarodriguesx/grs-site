import { useT } from '@/i18n/useT';
import { Metadados } from '@/layouts/Metadados';
import { SiteLayout } from '@/layouts/SiteLayout';
import { ComoTrabalhamos } from '@/sections/ComoTrabalhamos';
import { Hero } from '@/sections/Hero';
import { ObrasEntregues } from '@/sections/ObrasEntregues';
import { ServicosGrid } from '@/sections/ServicosGrid';
import { Sobre } from '@/sections/Sobre';
import type { Projeto } from '@/types/projeto';
import type { Servico } from '@/types/servico';

type Props = { servicos: Servico[]; projetos: Projeto[] };

export default function Home({ servicos, projetos }: Props) {
    const t = useT();

    return (
        <SiteLayout topoSobreFoto>
            <Metadados title={t('home.meta.titulo')} description={t('home.meta.descricao')} />
            <Hero />
            <ServicosGrid servicos={servicos} />
            <Sobre />
            <ObrasEntregues projetos={projetos} />
            <ComoTrabalhamos />
        </SiteLayout>
    );
}
