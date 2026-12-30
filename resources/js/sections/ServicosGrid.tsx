import { Eyebrow } from '@/components/ui/Eyebrow';
import { ServiceCard } from '@/components/ui/ServiceCard';
import { useT } from '@/i18n/useT';
import { registrarEvento } from '@/lib/analytics';
import { montarFoto } from '@/lib/foto';
import { VISUAL_DOS_SERVICOS } from '@/sections/servicos';
import { useRotas } from '@/sections/useRotas';
import type { Servico } from '@/types/servico';

const TAMANHO = '(min-width: 1024px) 290px, (min-width: 640px) 50vw, 100vw';
const TAMANHO_DO_DESTAQUE = '(min-width: 1024px) 600px, 100vw';

export function ServicosGrid({ servicos }: { servicos: Servico[] }) {
    const t = useT();
    const { orcamentoDe } = useRotas();

    return (
        <section id="servicos">
            <div className="mx-auto flex max-w-site flex-col gap-10 px-4 py-16 lg:px-12 lg:py-24">
                <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                    <div className="flex flex-col items-start gap-4">
                        <Eyebrow>{t('home.servicos.rotulo')}</Eyebrow>
                        <h2 className="display-lg">
                            {t('home.servicos.titulo_linha_1')}{' '}
                            <span className="block text-accent">{t('home.servicos.titulo_linha_2')}</span>
                        </h2>
                    </div>
                    <p className="max-w-md text-steel">{t('home.servicos.texto')}</p>
                </div>
                <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {servicos.map(({ codigo, titulo, descricao, descricaoDaFoto, destaque }) => {
                        const visual = VISUAL_DOS_SERVICOS[codigo];

                        return (
                            visual && (
                                <li key={codigo} className={destaque ? 'sm:col-span-2 lg:row-span-2' : ''}>
                                    <ServiceCard
                                        title={titulo}
                                        description={descricao}
                                        cta={t('home.servicos.saiba_mais')}
                                        href={orcamentoDe(codigo)}
                                        onClick={() => registrarEvento('orcamento_clicado', { origem: 'servicos', servico: codigo })}
                                        photo={montarFoto(visual.imagem, {
                                            alt: descricaoDaFoto,
                                            focal: visual.focal,
                                            sizes: destaque ? TAMANHO_DO_DESTAQUE : TAMANHO,
                                        })}
                                        icon={visual.icone}
                                        featured={destaque}
                                    />
                                </li>
                            )
                        );
                    })}
                </ul>
            </div>
        </section>
    );
}
