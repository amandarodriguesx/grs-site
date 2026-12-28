import { usePage } from '@inertiajs/react';
import { useT } from '@/i18n/useT';
import { Metadados } from '@/layouts/Metadados';
import { SiteLayout } from '@/layouts/SiteLayout';
import fotoDoHero from '../../images/hero/hero-quadra.jpg';

type Props = {
    pagina: 'inicio' | 'orcamento' | 'privacidade';
};

/** Guarda o lugar das páginas da fase 1 enquanto o layout é conferido. Sai na etapa 9. */
export default function Provisoria({ pagina }: Props) {
    const { name } = usePage().props;
    const t = useT();

    if (pagina !== 'inicio') {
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

    return (
        <SiteLayout topoSobreFoto>
            <Metadados title={name} />
            <div className="relative flex min-h-screen items-center">
                <img src={fotoDoHero} alt="" className="absolute inset-0 size-full object-cover" />
                <div className="absolute inset-0 scrim-hero" />
                <div className="absolute inset-x-0 top-0 h-32 scrim-top" />
                <h1 className="relative mx-auto w-full max-w-site px-4 display-xl lg:px-12">
                    {t('provisoria.titulo_linha_1')} <span className="block text-accent">{t('provisoria.titulo_linha_2')}</span>
                </h1>
            </div>
            {/* Lugar das seções das etapas 4 e 5, para os links do menu já terem destino. */}
            {(['servicos', 'empresa', 'projetos'] as const).map((secao) => (
                <section key={secao} id={secao === 'empresa' ? 'sobre' : secao} className="border-t border-line">
                    <div className="mx-auto min-h-96 max-w-site px-4 py-24 lg:px-12">
                        <h2 className="display-lg">{t(`layout.nav.${secao}`)}</h2>
                    </div>
                </section>
            ))}
        </SiteLayout>
    );
}
