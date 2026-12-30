import { useState } from 'react';
import { FilterButton } from '@/components/ui/FilterButton';
import { ProjectCard } from '@/components/ui/ProjectCard';
import { useT } from '@/i18n/useT';
import { montarFoto } from '@/lib/foto';
import { FOTOS_DAS_OBRAS } from '@/sections/obras';
import type { CategoriaDeProjeto, Projeto } from '@/types/projeto';

const TAMANHO = '(min-width: 1024px) 380px, (min-width: 768px) 50vw, 100vw';

export function ObrasEntregues({ projetos }: { projetos: Projeto[] }) {
    const t = useT();
    const [filtro, setFiltro] = useState<CategoriaDeProjeto | null>(null);

    // Só as categorias que têm obra: nenhum filtro leva a uma lista vazia.
    const categorias = [...new Set(projetos.map(({ categoria }) => categoria))];
    const visiveis = projetos.filter(({ categoria }) => filtro === null || categoria === filtro);

    return (
        <section id="projetos" className="border-t border-line">
            <div className="mx-auto flex max-w-site flex-col gap-10 px-4 py-16 lg:px-12 lg:py-24">
                <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                    <h2 className="display-lg">
                        {t('home.obras.titulo_linha_1')}{' '}
                        <span className="block text-accent">{t('home.obras.titulo_linha_2')}</span>
                    </h2>
                    {categorias.length > 1 && (
                        <div role="group" aria-label={t('home.obras.filtrar')} className="flex flex-wrap gap-2">
                            <FilterButton active={filtro === null} onClick={() => setFiltro(null)}>
                                {t('home.obras.filtro_todas')}
                            </FilterButton>
                            {categorias.map((categoria) => (
                                <FilterButton
                                    key={categoria}
                                    active={filtro === categoria}
                                    onClick={() => setFiltro(categoria)}
                                >
                                    {t(`home.obras.categorias.${categoria}.filtro`)}
                                </FilterButton>
                            ))}
                        </div>
                    )}
                </div>
                <ul className="grid gap-x-6 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
                    {visiveis.map(({ codigo, categoria, nome, cidade, ano, descricaoDaFoto }) => {
                        const imagem = FOTOS_DAS_OBRAS[codigo];

                        return (
                            imagem && (
                                <li key={codigo}>
                                    <ProjectCard
                                        name={nome ?? t('home.obras.sem_nome')}
                                        details={[
                                            t(`home.obras.categorias.${categoria}.ficha`),
                                            cidade ?? t('home.obras.sem_cidade'),
                                            ano?.toString() ?? t('home.obras.sem_ano'),
                                        ]}
                                        photo={montarFoto(imagem, { alt: descricaoDaFoto, sizes: TAMANHO })}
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
