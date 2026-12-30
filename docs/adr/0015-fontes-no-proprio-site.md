# 0015 — Fontes no próprio site, com @fontsource

- **Status:** aceita (instalação aprovada em 30/12/2026)
- **Data:** 2026-12-30

## Contexto

As fontes vinham do Google Fonts. No celular, o CSS delas segurava a primeira pintura de todas as páginas: o Lighthouse apontou de 1,2 a 2 s de atraso. Além disso, o Google recebia o IP de cada visitante. O `docs/05-3d-e-performance.md` já previa a troca se a velocidade sofresse.

## Decisão

- As fontes vêm dos pacotes `@fontsource/saira`, `@fontsource/barlow` e `@fontsource/ibm-plex-mono`, e o build as publica com o site.
- `resources/css/fontes.css` declara só os pesos do design system e o alfabeto latino, com os mesmos nomes dos tokens.
- As duas da primeira tela têm `preload`.

## Consequências

- Nenhum pedido sai para o Google: a CSP e a política de privacidade ficam mais simples.
- Um peso novo no design system precisa de um `@font-face` novo, senão o navegador inventa o peso.
- Letras fora do alfabeto latino aparecem na fonte do sistema.
- As três fontes têm licença livre (OFL 1.1).

## Alternativas consideradas

- **Continuar no Google Fonts:** a home não chegava à nota 90 no celular.
- **`@fontsource-variable/saira`:** 75 KB para usar dois pesos; as duas versões fixas somam 30 KB.
- **Copiar os arquivos para o repositório:** funcionaria, mas sem versão nem atualização pelo Dependabot.
