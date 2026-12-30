import type { DadosDoPedido, ErrosDoPedido } from '@/types/orcamento';

export type PropsDoPasso = {
    dados: DadosDoPedido;
    erros: ErrosDoPedido;
    mudar: (mudancas: Partial<DadosDoPedido>) => void;
};
