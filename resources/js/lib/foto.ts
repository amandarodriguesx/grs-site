import type { Foto, ImagemGerada } from '@/types/foto';

/**
 * `sizes` de uma foto que cobre uma caixa de altura fixa. Numa caixa alta e estreita a foto é cortada
 * dos lados, então aparece mais larga que a caixa: pela largura da tela, o navegador baixaria uma pequena.
 */
export function larguraParaCobrir({ img }: ImagemGerada, largura: string, altura: number): string {
    return `max(${largura}, ${Math.ceil((altura * img.w) / img.h)}px)`;
}

/** Outra versão da foto, usada no lugar da principal quando a tela atende a `media`. */
type Versao = { imagem: ImagemGerada; media: string; sizes: string };

const formatos = ({ sources }: ImagemGerada) => Object.entries(sources).map(([formato, srcSet]) => ({ type: `image/${formato}`, srcSet }));

/** Junta uma foto gerada no build com o texto e o enquadramento de quem a usa. */
export function montarFoto(imagem: ImagemGerada, dados: Pick<Foto, 'alt' | 'sizes' | 'focal'>, versao?: Versao): Foto {
    return {
        ...dados,
        src: imagem.img.src,
        width: imagem.img.w,
        height: imagem.img.h,
        // O navegador usa a primeira que serve, então a versão com `media` vem antes.
        sources: [
            ...(versao ? formatos(versao.imagem).map((fonte) => ({ ...fonte, media: versao.media, sizes: versao.sizes })) : []),
            ...formatos(imagem),
        ],
    };
}
