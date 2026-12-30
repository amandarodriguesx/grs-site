import { Fragment } from 'react';
import { ButtonLink } from '@/components/ui/Button';
import { HeroCarousel } from '@/components/ui/HeroCarousel';
import { useT } from '@/i18n/useT';
import { registrarEvento } from '@/lib/analytics';
import { larguraParaCobrir, montarFoto } from '@/lib/foto';
import { useRotas } from '@/sections/useRotas';
import condominio from '../../images/hero/hero-condominio.jpg?w=640;1024;1600;2400&format=avif;webp;jpg&as=picture';
import condominioCelular from '../../images/hero/hero-condominio.jpg?corte=480x680&foco=focal-hero-condominio&w=480;720;840;950&format=avif;webp;jpg&as=picture';
import estrutura from '../../images/hero/hero-estrutura.jpg?w=640;1024;1600;2400&format=avif;webp;jpg&as=picture';
import estruturaCelular from '../../images/hero/hero-estrutura.jpg?corte=480x680&foco=focal-hero-estrutura&w=480;720;840;950&format=avif;webp;jpg&as=picture';
import quadra from '../../images/hero/hero-quadra.jpg?w=640;1024;1600;2400&format=avif;webp;jpg&as=picture';
import quadraCelular from '../../images/hero/hero-quadra.jpg?corte=480x680&foco=focal-hero-quadra&w=480;720;840;950&format=avif;webp;jpg&as=picture';
import skate from '../../images/hero/hero-skate.jpg?w=640;1024;1600;2400&format=avif;webp;jpg&as=picture';
import skateCelular from '../../images/hero/hero-skate.jpg?corte=480x680&foco=focal-hero-skate&w=480;720;840;950&format=avif;webp;jpg&as=picture';

/** A ordem é a do design system. Uma foto fora do padrão (noite, luz quente, aço) sai da lista. */
const FOTOS = [
    { chave: 'skate', imagem: skate, celular: skateCelular, focal: 'focal-hero-skate' },
    { chave: 'quadras', imagem: quadra, celular: quadraCelular, focal: 'focal-hero-quadra' },
    { chave: 'estruturas', imagem: estrutura, celular: estruturaCelular, focal: 'focal-hero-estrutura' },
    { chave: 'condominios', imagem: condominio, celular: condominioCelular, focal: 'focal-hero-condominio' },
] as const;

export function Hero() {
    const t = useT();
    const { orcamento } = useRotas();

    const fotos = FOTOS.map(({ chave, imagem, celular, focal }, indice) => ({
        foto: montarFoto(
            imagem,
            {
                alt: t(`home.hero.fotos.${chave}.alt`),
                focal,
                // As alturas do HeroCarousel.
                sizes: `(min-width: 1024px) ${larguraParaCobrir(imagem, '100vw', 760)}, ${larguraParaCobrir(imagem, '100vw', 680)}`,
            },
            // No celular aparece menos da metade da largura da foto: os lados escondidos nem são baixados.
            { imagem: celular, media: '(max-width: 480px)', sizes: '480px' },
        ),
        rotulo: t('home.hero.mostrar_foto', { n: indice + 1, nome: t(`home.hero.fotos.${chave}.nome`) }),
    }));

    return (
        <HeroCarousel fotos={fotos} rotulo={t('home.hero.escolher_foto')}>
            <div className="flex max-w-3xl flex-col gap-4">
                <h1 className="display-xl">
                    {t('home.hero.titulo_linha_1')} <span className="block text-accent">{t('home.hero.titulo_linha_2')}</span>
                </h1>
                <p className="max-w-md text-ink/85">
                    {t('home.hero.linha_1')
                        .split(' · ')
                        .map((parte, indice) => (
                            <Fragment key={parte}>
                                {indice > 0 && <span className="text-accent"> · </span>}
                                {parte}
                            </Fragment>
                        ))}
                    <span className="block">{t('home.hero.linha_2')}</span>
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                    <ButtonLink href={orcamento} arrow onClick={() => registrarEvento('orcamento_clicado', { origem: 'hero' })}>
                        {t('layout.cta.orcamento')}
                    </ButtonLink>
                    <ButtonLink href="#servicos" variant="outline" arrow>
                        {t('home.hero.secundario')}
                    </ButtonLink>
                </div>
            </div>
        </HeroCarousel>
    );
}
