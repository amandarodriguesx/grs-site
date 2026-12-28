export type IdiomaDaPagina = {
    atual: 'pt-BR' | 'en';
    /** Nulo em páginas internas, que só existem em português. */
    canonical: string | null;
    alternativas: { tag: 'pt-BR' | 'en'; url: string }[];
};
