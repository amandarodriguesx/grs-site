# 0006 — 3D como melhoria progressiva

- **Status:** aceita
- **Data:** 2026-12-24

## Contexto

O 3D é o diferencial pedido pelo cliente, mas a maioria das visitas é no celular, e o objetivo do site é o pedido de orçamento.

## Decisão

- O site funciona inteiro sem 3D. Cada cena tem uma foto no mesmo lugar e tamanho.
- Cenas só por `lazy(() => import('@/three/...'))`, carregadas quando a página está interativa e o elemento entra na tela. O ESLint barra o import direto.
- Sem 3D com "reduzir movimento", aparelho fraco, conexão lenta ou sem WebGL.
- Metas de performance em `docs/05-3d-e-performance.md`, verificadas pelo Lighthouse CI.

## Consequências

- O 3D pode ser trocado ou desligado sem mexer nas páginas.
- Cada cena exige também a versão estática (já existe: as fotos do mockup).
