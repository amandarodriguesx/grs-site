import type { ErrosDoPedido, PerguntaDoServico, Respostas } from '@/types/orcamento';

/** Conferências de conforto: quem decide é o servidor (EnviarPedidoDeOrcamentoRequest). */

const TIPOS_DE_FOTO = ['image/jpeg', 'image/png', 'image/webp'];
const TAMANHO_DA_FOTO = 8 * 1024 * 1024;

/** Pelo nome, para o iPhone converter as fotos HEIC antes de enviar. */
export const FOTOS_ACEITAS = TIPOS_DE_FOTO.join(',');

export const fotoServe = ({ type, size }: File) => TIPOS_DE_FOTO.includes(type) && size <= TAMANHO_DA_FOTO;

export const temDDD = (telefone: string) => telefone.replace(/\D/g, '').length >= 10;

/** O passo do primeiro campo com erro. O que não é de um campo, como o limite de envios, aparece no último. */
export function passoDoErro(erros: ErrosDoPedido): number {
    const passos = Object.keys(erros).map((campo) => {
        if (campo === 'servico') {
            return 1;
        }

        return /^(cidade|prazo|medidas|descricao|fotos|especificacoes)(\.|$)/.test(campo) ? 2 : 3;
    });

    return Math.min(...passos, 3);
}

const NAO_SEI = 'nao-sei';

/** Marca ou desmarca uma opção. "Ainda não sei" não combina com as outras. */
export function alternarOpcao(marcadas: string[], opcao: string): string[] {
    if (marcadas.includes(opcao)) {
        return marcadas.filter((marcada) => marcada !== opcao);
    }

    return opcao === NAO_SEI ? [NAO_SEI] : [...marcadas.filter((marcada) => marcada !== NAO_SEI), opcao];
}

export const perguntaAparece = ({ soSe }: PerguntaDoServico, respostas: Respostas) =>
    soSe === null || respostas[soSe[0]] === soSe[1];
