import { usePage } from '@inertiajs/react';
import type { Textos } from '@/types/textos.generated';

type Caminho<T> = {
    [K in keyof T & string]: T[K] extends string ? K : `${K}.${Caminho<T[K]>}`;
}[keyof T & string];

/** Endereço de um texto em lang/, como "provisoria.botao". */
export type ChaveDeTexto = Caminho<Textos>;

type Trocas = Record<string, string | number>;

/** Procura o texto e troca os marcadores no formato do Laravel (":nome"). Sem o texto, devolve a chave. */
export function traduzir(textos: unknown, chave: string, trocas: Trocas = {}): string {
    const texto = chave
        .split('.')
        .reduce<unknown>((no, parte) => (typeof no === 'object' && no !== null ? (no as Record<string, unknown>)[parte] : undefined), textos);

    if (typeof texto !== 'string') {
        return chave;
    }

    // Uma passada só: o valor trocado nunca é lido de novo como marcador.
    return texto.replace(/:([a-z_]+)/g, (marcador, nome: string) => String(trocas[nome] ?? marcador));
}

/** Textos da página atual, no idioma do endereço. O controller escolhe quais grupos chegam aqui. */
export function useT() {
    const { textos } = usePage().props;

    return (chave: ChaveDeTexto, trocas?: Trocas) => traduzir(textos, chave, trocas);
}

/** Texto de um código que vem do servidor, como o de um serviço. Sem o texto, vale o padrão. */
export function useTextoDoCodigo() {
    const { textos } = usePage().props;

    return (chave: string, padrao: string) => {
        const texto = traduzir(textos, chave);

        return texto === chave ? padrao : texto;
    };
}
