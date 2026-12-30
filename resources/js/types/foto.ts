/** O que o vite-imagetools devolve para uma foto importada com `as=picture`. */
export type ImagemGerada = {
    /** srcset por formato, do mais leve para o mais pesado. */
    sources: Record<string, string>;
    img: { src: string; w: number; h: number };
};

export type Foto = {
    src: string;
    alt: string;
    width: number;
    height: number;
    /** Versões mais leves; o navegador usa a primeira que entende. */
    sources?: { type: string; srcSet: string; media?: string; sizes?: string }[];
    sizes?: string;
    /** Classe `focal-*` do ponto da foto que não pode ser cortado. */
    focal?: string;
};
