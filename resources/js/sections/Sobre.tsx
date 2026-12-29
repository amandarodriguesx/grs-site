import { Award, Cog, Handshake } from 'lucide-react';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Icon } from '@/components/ui/Icon';
import { Imagem } from '@/components/ui/Imagem';
import { useT } from '@/i18n/useT';
import { larguraParaCobrir, montarFoto } from '@/lib/foto';
import imagem from '../../images/sobre/sobre-skate.jpg?w=640;1024;1600&format=avif;webp;jpg&as=picture';

const PILARES = [
    { chave: 'qualidade', icone: Award },
    { chave: 'tecnologia', icone: Cog },
    { chave: 'parceria', icone: Handshake },
] as const;

/** O "Saiba mais" do mockup entra na fase 2, com a página da empresa. */
export function Sobre() {
    const t = useT();
    const foto = montarFoto(imagem, {
        alt: t('home.sobre.alt_foto'),
        focal: 'focal-sobre',
        // A altura mínima da caixa, logo abaixo.
        sizes: `(min-width: 1024px) ${larguraParaCobrir(imagem, '380px', 380)}, ${larguraParaCobrir(imagem, '100vw', 380)}`,
    });

    return (
        <section id="sobre" className="bg-surface-low">
            <div className="mx-auto grid max-w-site items-center gap-10 px-4 py-14 lg:grid-cols-3 lg:gap-12 lg:px-12 lg:py-20">
                <div className="flex flex-col items-start gap-4">
                    <Eyebrow>{t('home.sobre.rotulo')}</Eyebrow>
                    <h2 className="heading">
                        {t('home.sobre.titulo_linha_1')} <span className="block">{t('home.sobre.titulo_linha_2')}</span>
                    </h2>
                    <p className="text-pretty text-steel">{t('home.sobre.texto')}</p>
                </div>
                <ul className="flex flex-col gap-7 lg:border-l lg:border-accent/60 lg:pl-10">
                    {PILARES.map(({ chave, icone }) => (
                        <li key={chave} className="flex items-center gap-4">
                            <span className="text-accent">
                                <Icon icon={icone} size="lg" />
                            </span>
                            <div>
                                <h3 className="card-title">{t(`home.sobre.pilares.${chave}.titulo`)}</h3>
                                <p className="body-sm text-steel">{t(`home.sobre.pilares.${chave}.texto`)}</p>
                            </div>
                        </li>
                    ))}
                </ul>
                <div className="relative flex min-h-95 items-center overflow-hidden bg-surface-raised lg:clip-slant">
                    <Imagem foto={foto} className="absolute inset-0 size-full object-cover" />
                    <div aria-hidden="true" className="absolute inset-0 scrim-side" />
                    <div className="relative ml-6 flex -rotate-4 flex-col gap-1 lg:ml-14">
                        <p className="flex flex-col card-title-lg font-extrabold italic">
                            <span>{t('home.sobre.frase_linha_1')} </span>
                            <span>{t('home.sobre.frase_linha_2')} </span>
                            <span className="display-lg text-accent">{t('home.sobre.frase_linha_3')}</span>
                        </p>
                        <span aria-hidden="true" className="mt-1 h-1 w-11/12 -skew-x-30 rounded-pill bg-accent shadow-glow-line" />
                    </div>
                </div>
            </div>
        </section>
    );
}
