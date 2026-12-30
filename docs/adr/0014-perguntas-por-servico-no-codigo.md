# 0014 — Perguntas de cada serviço definidas no código

- **Status:** aceita
- **Data:** 2026-12-29

## Contexto

O formulário aprovado no mockup faz as mesmas perguntas para todos os serviços. Foi pedido que cada serviço tenha as suas (medidas, quantidade, superfície, pintura), todas opcionais, para o pedido já chegar mais completo à GRS.

## Decisão

- As perguntas ficam no domínio, em `PerguntasDoServico`, pelo código do serviço. O texto delas fica em `lang/*/especificacoes.php`.
- `Especificacoes` confere as respostas. Pergunta em branco ou de outro serviço fica de fora; opção que não existe é erro.
- As respostas são gravadas numa coluna JSON, `especificacoes`, pelos códigos, e não pelos textos.
- Na tela, elas ficam recolhidas no passo 2, para o formulário continuar curto.

## Consequências

- Mudar uma pergunta exige mudar o código. Um teste garante que toda pergunta e opção tem texto nas duas línguas.
- Um serviço criado no painel (fase 2) recebe só as perguntas gerais da obra.
- Se um código de opção for retirado, os pedidos antigos ainda o têm gravado: mantenha o texto dele.

## Alternativas consideradas

- **Perguntas cadastradas no painel:** mais flexível, mas é um construtor de formulários. Reavaliar na fase 2 se a GRS mudar as perguntas com frequência.
- **Uma coluna por pergunta:** seriam 27 colunas, quase todas vazias.
