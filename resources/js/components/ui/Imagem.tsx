import type { Ref } from 'react';
import type { Foto } from '@/types/foto';

type Props = {
    foto: Foto;
    className?: string;
    /** `alta` só na foto principal da primeira tela. As outras esperam chegar perto da tela. */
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
 * O `<picture>` some do layout, e os `<source>` precisam sumir junto: sem `hidden`, viram itens vazios
 * quando o elemento de fora é flex ou grid.
 */
export function Imagem({ foto, className = '', prioridade = 'sob-demanda', ref }: Props) {
    return (
        <picture className="contents">
            {foto.sources?.map(({ type, srcSet }) => (
                <source key={type} type={type} srcSet={srcSet} sizes={foto.sizes} className="hidden" />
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
}
