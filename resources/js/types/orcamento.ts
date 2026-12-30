/** O que o Laravel envia (App\Application\Orcamento\AbrirFormularioDeOrcamento). */
export type PerguntaDoServico = {
    codigo: string;
    tipo: 'texto' | 'numero' | 'escolha' | 'varias';
    opcoes: string[];
    /** Letras de um texto ou o maior número aceito. */
    limite: number;
    /** A pergunta e a resposta que fazem esta aparecer. */
    soSe: [string, string] | null;
};

export type ServicoDoFormulario = {
    codigo: string;
    titulo: string;
    descricao: string;
    perguntas: PerguntaDoServico[];
};

export type FormularioDeOrcamento = {
    servicos: ServicoDoFormulario[];
    servicoMarcado: string | null;
    prazos: string[];
    maximoDeFotos: number;
};

export type Respostas = Record<string, string | string[]>;

/** Os campos do pedido, com os nomes que o servidor espera. */
export type DadosDoPedido = {
    servico: string;
    cidade: string;
    prazo: string;
    medidas: string;
    descricao: string;
    especificacoes: Respostas;
    fotos: File[];
    nome: string;
    whatsapp: string;
    email: string;
    consentimento: boolean;
    captcha: string;
};

/** Mensagens por campo, como "nome" ou "especificacoes.pintura". */
export type ErrosDoPedido = Partial<Record<string, string>>;

export type PedidoEnviado = { nome: string; servico: string };
