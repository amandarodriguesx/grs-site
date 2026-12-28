# 3D, movimento e performance

O 3D é o diferencial do site, mas o site funciona inteiro sem ele. Ele entra na fase 3 (`docs/07-roadmap.md`); até lá, cada lugar que vai receber uma cena mostra a foto aprovada no mockup.

## Metas (verificadas pelo Lighthouse CI)

| Métrica | Meta no celular |
| --- | --- |
| LCP (maior elemento da primeira tela) | menor que 2,5 s |
| CLS (layout pulando) | menor que 0,1 |
| INP (resposta a toque) | menor que 200 ms |
| Performance no Lighthouse | 90 ou mais |
| Acessibilidade no Lighthouse | 95 ou mais |
| JavaScript da primeira tela (sem 3D) | até 200 KB comprimido |
| Cada modelo 3D | até cerca de 3 MB |

## Imagens

- A foto do hero é o LCP: `fetchpriority="high"`, sem `loading="lazy"`, em AVIF e WebP com `srcset` (640, 1024 e 1600px, porque as fotos atuais vão até 1672px; inclua 2400px quando houver a foto oficial).
- O `sizes` do hero conta com a altura (`larguraParaCobrir()`): no celular a foto aparece bem mais larga que a tela.
- As outras fotos do carrossel do hero só entram na página depois do evento `load`.
- Todas as outras fotos com `loading="lazy"`, `decoding="async"`, `width` e `height` (para não pular layout).
- O Vite gera os formatos e tamanhos (plugin `vite-imagetools`, instalado na fase 1). Originais em `resources/images/`.
- Fotos enviadas pelo painel ganham versões menores na hora do upload (conversões do `spatie/laravel-medialibrary` ou equivalente, decidir na fase 2).

## Fontes

- Saira, Barlow e IBM Plex Mono com `display=swap` e `preconnect` para `fonts.gstatic.com`.
- Só os pesos usados: Saira 700/800 (normal e itálico), Barlow 400/500/600, Plex Mono 500.
- Se o LCP sofrer por causa das fontes, hospedar localmente com `@fontsource` (ADR).

## 3D (fase 3)

- **Ferramentas:** Three.js com React Three Fiber e drei. Movimento com GSAP ScrollTrigger e Lenis para o scroll suave.
- **Onde:** hero da home, a decidir por causa do carrossel (`docs/09-decisoes-em-aberto.md`) (uma estrutura metálica que se monta peça por peça com a rolagem, iluminada em laranja), uma cena por serviço e um visualizador nos projetos que tiverem modelo.
- **Modelos:** SketchUp → exportar glTF → Blender (limpar, juntar materiais, reduzir polígonos) → `gltf-transform optimize` com Draco ou Meshopt e texturas KTX2. Guardar em `public/models/`.
- **Materiais:** aço em `steel` (#bfc1bf) com metalness alto, luz quente em `accent` (#ef8f22), fundo `bg` (#0e0f11). As cores vêm de `design/tokens/tokens.json`, lidas por `lib/tokens.ts`, nunca escritas na cena.

### Regras de carregamento

1. A cena só é importada com `lazy(() => import('@/three/...'))` (o ESLint barra o import direto).
2. Ela começa a carregar depois que a página está interativa e o elemento entrou na tela (`IntersectionObserver` + `requestIdleCallback`).
3. Até a cena estar pronta, aparece a foto do mockup no mesmo lugar e tamanho. A troca é com fade, sem pular layout.
4. Sem 3D (fica só a foto) quando:
   - o visitante ativou "reduzir movimento" (`prefers-reduced-motion: reduce`);
   - o aparelho é fraco: `navigator.hardwareConcurrency <= 4` ou `navigator.deviceMemory <= 4`;
   - a conexão é lenta ou econômica (`navigator.connection.saveData` ou `effectiveType` 2g/3g);
   - o WebGL não está disponível.
5. A cena pausa (`frameloop="demand"`) fora da tela e quando a aba está escondida.
6. O botão de orçamento e o texto do hero nunca dependem da cena.

## Movimento no resto do site

- Entradas de texto e cards de 300 a 600 ms, sem quicar, só na primeira vez que aparecem.
- Linhas de luz que "acendem" da esquerda para a direita.
- Parallax leve nas fotos grandes, desligado com "reduzir movimento".
- Vídeos curtos em loop nos cards de serviço só quando houver vídeo real, sem som, com `poster` e `preload="none"`.
