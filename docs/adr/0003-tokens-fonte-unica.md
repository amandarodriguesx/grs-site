# 0003 — Tokens do design system como fonte única

- **Status:** aceita
- **Data:** 2026-12-24

## Contexto

O cliente aprovou um visual específico (noite, aço, laranja #EF8F22, Saira itálico). Cores e medidas soltas no código fazem o site derivar do aprovado em poucas semanas.

## Decisão

- `design/tokens/tokens.json` é a única fonte de cores, tipos, cantos, sombras e espaços.
- `scripts/build-tokens.mjs` gera `resources/css/tokens.generated.css` (bloco `@theme` do Tailwind 4 e um `@utility` por estilo de texto). O CI roda `npm run tokens:check`.
- As cores padrão do Tailwind são desligadas: só existem as da marca.
- O ESLint barra `#hex`, valores arbitrários do Tailwind (`w-[37px]`) e `style={{}}` nos componentes.
- Espaços usam a escala padrão do Tailwind, que coincide com a do design system (base 4px).

## Consequências

- Mudar a cor da marca é mudar uma linha do JSON.
- Um valor novo exige criar o token, o que obriga a pensar se ele cabe no sistema.
- O design system original (artifact "GRS") e este JSON precisam ficar iguais; a cópia do repositório é a que vale para o código.
