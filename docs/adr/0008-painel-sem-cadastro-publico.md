# 0008 — Painel Filament sem área do cliente

- **Status:** aceita
- **Data:** 2026-12-24

## Contexto

O starter kit de React traz cadastro, login e dashboard para o público. O site não tem área do cliente: quem pede orçamento não cria conta.

## Decisão

- Remover do starter kit as rotas, páginas e testes de cadastro, login, dashboard e configurações do público.
- O único login é o do painel Filament em `/admin`, com dois fatores obrigatório, sem cadastro aberto. Usuários criados por `sail artisan grs:criar-admin`.

## Consequências

- Menos superfície de ataque e menos código para manter.
- Se um dia houver área do cliente, ela volta com ADR próprio.
