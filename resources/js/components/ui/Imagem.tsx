import type { Ref } from 'react';
import { usePaginaCarregada } from '@/lib/navegador';
import type { Foto } from '@/types/foto';

type Props = {
    foto: Foto;
    className?: string;
    /** `alta` só na foto principal da primeira tela. As outras esperam a página carregar e chegar perto da tela. */
    prioridade?: 'alta' | 'baixa' | 'sob-demanda';
    ref?: Ref<HTMLImageElement>;
};

const CARREGAMENTO = {
    alta: { fetchPriority: 'high' },
    baixa: { fetchPriority: 'low', decoding: 'async' },
    'sob-demanda': { loading: 'lazy', decoding: 'async' },
} as const;

/**
 * Foto com versões mais leves. O tamanho e a posição vêm de quem usa.
 *
 * Só com `loading="lazy"`, o navegador já baixa o que está a poucas telas de distância, e isso atrasa a foto principal.
 * Por isso as fotos sob demanda entram depois do `load`; sem JavaScript, vale a do `<noscript>`.
 *
 * O `<picture>` some do layout, e os `<source>` precisam sumir junto: sem `hidden`, viram itens vazios
 * quando o elemento de fora é flex ou grid.
 */
export function Imagem({ foto, className = '', prioridade = 'sob-demanda', ref }: Props) {
    const carregou = usePaginaCarregada();
    const figura = (
        <picture className="contents">
            {foto.sources?.map(({ type, srcSet, media, sizes = foto.sizes }) => (
                <source key={srcSet} type={type} media={media} srcSet={srcSet} sizes={sizes} className="hidden" />
            ))}
            <img
                ref={ref}
                {...CARREGAMENTO[prioridade]}
                src={foto.src}
                alt={foto.alt}
                width={foto.width}
                height={foto.height}
                className={`${className} ${foto.focal ?? ''}`}
            />
        </picture>
    );

    return carregou || prioridade !== 'sob-demanda' ? figura : <noscript>{figura}</noscript>;
}
