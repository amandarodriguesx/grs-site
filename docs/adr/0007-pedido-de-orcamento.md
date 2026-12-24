# 0007 — Como o pedido de orçamento chega à GRS

- **Status:** aceita
- **Data:** 2026-12-24

## Contexto

O pedido de orçamento é a ação principal do site. O brief pede envio "por e-mail e WhatsApp". Os canais oficiais ainda estão sendo criados.

## Decisão

- O pedido é gravado no banco e a GRS recebe um e-mail com o resumo e as fotos (fila do Laravel, para não atrasar a resposta).
- A tela de confirmação oferece "Continuar no WhatsApp", um link `wa.me` para o número oficial com o resumo do pedido já escrito.
- Proteções: Turnstile, rate limit por IP e por telefone, validação no servidor, fotos em disco privado (detalhes em `docs/04-seguranca.md`).
- Os pedidos aparecem no painel com status (novo, em análise, respondido, fechado, perdido).

## Consequências

- Sem custo e sem aprovação da Meta no MVP.
- A mensagem no WhatsApp depende de o visitante tocar no link.

## Alternativas consideradas

- **API oficial do WhatsApp Business para avisar a GRS automaticamente:** tem custo por conversa e exige aprovação. Reavaliar depois do lançamento.
