# 0005 — Português na raiz e inglês em /en

- **Status:** aceita
- **Data:** 2026-12-24

## Contexto

O site é bilíngue. A maioria dos visitantes fala português e chega pelo Google.

## Decisão

- Português sem prefixo (`/servicos/...`), inglês em `/en` (`/en/services/...`), com URLs traduzidas.
- Um middleware define o idioma pelo prefixo. O seletor PT/EN leva à página equivalente no outro idioma.
- Textos de interface em `lang/pt_BR` e `lang/en`, enviados ao React só com os grupos que cada página usa (`useT()` em `resources/js/i18n`).
- Conteúdo do painel traduzível por campo.
- `hreflang`, `canonical` e `<html lang>` em toda página, gerados no SSR.
- O pedido de orçamento guarda o idioma para a resposta sair na mesma língua.

## Consequências

- Cada rota pública é declarada para os dois idiomas, com nomes `pt.*` e `en.*`.
- Teste de feature garante que toda rota pública existe nos dois idiomas e tem `hreflang`.

## Alternativas consideradas

- **Detectar idioma pelo navegador e redirecionar:** atrapalha o Google e quem compartilha links.
- **Subdomínio (en.dominio):** mais configuração de DNS e certificado, sem ganho aqui.
