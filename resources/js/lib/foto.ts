import type { Foto, ImagemGerada } from '@/types/foto';

/**
 * `sizes` de uma foto que cobre uma caixa de altura fixa. Numa caixa alta e estreita a foto é cortada
 * dos lados, então aparece mais larga que a caixa: pela largura da tela, o navegador baixaria uma pequena.
 */
export function larguraParaCobrir({ img }: ImagemGerada, largura: string, altura: number): string {
    return `max(${largura}, ${Math.ceil((altura * img.w) / img.h)}px)`;
}

/** Junta uma foto gerada no build com o texto e o enquadramento de quem a usa. */
export function montarFoto(imagem: ImagemGerada, dados: Pick<Foto, 'alt' | 'sizes' | 'focal'>): Foto {
    return {
        ...dados,
        src: imagem.img.src,
        width: imagem.img.w,
        height: imagem.img.h,
        sources: Object.entries(imagem.sources).map(([formato, srcSet]) => ({ type: `image/${formato}`, srcSet })),
    };
}
