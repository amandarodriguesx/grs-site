/**
 * O que o site mede (docs/01-brief.md, Conversão). Os dados aceitos são só estes, de propósito: nunca nome,
 * telefone, e-mail ou texto digitado.
 */
type Eventos = {
    /** Clique num botão que leva ao orçamento. */
    orcamento_clicado: { origem: 'topo' | 'menu' | 'hero' | 'servicos' | 'convite'; servico?: string };
    /** O servidor aceitou o pedido. */
    pedido_enviado: { servico: string };
    whatsapp_clicado: { origem: 'flutuante' | 'convite' | 'rodape' | 'orcamento' | 'confirmacao' | 'privacidade' };
};

/**
 * Único lugar que fala com o serviço de analytics. Ainda não há um: ele é escolhido na fase 4, com ADR. Até lá,
 * nada sai do navegador; com `npm run dev`, o evento aparece no console.
 */
export function registrarEvento<Nome extends keyof Eventos>(nome: Nome, dados: Eventos[Nome]): void {
    if (import.meta.env.DEV) {
        console.debug('[evento]', nome, dados);
    }
}
