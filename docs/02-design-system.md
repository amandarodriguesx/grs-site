# Design system GRS

Cópia do design system "GRS" (https://claude.ai/artifact/7Lt1ZRB3m9wJLnrWXefRvp), atualizada com os padrões aprovados nos mockups. Os valores vivem em `design/tokens/tokens.json`; este arquivo diz como usá-los.

Estruturas metálicas e engenharia, do projeto à montagem. A GRS é uma empresa que vai até o cliente: o site mostra obras entregues e leva a um pedido de orçamento. Tudo neste sistema serve a duas coisas: parecer um estúdio de engenharia sério e deixar o orçamento sempre a um clique.

## Estilo: robusto e profissional

O visual segue a referência aprovada pelo cliente: noite, aço e luz laranja. Toda tela nova aplica estes pontos:

- Fotos noturnas de obras entregues, com a luz quente da própria obra. No hero, sempre uma obra entregue (quadra, pista, estrutura), nunca a fachada da empresa.
- Linhas de luz em `accent` com `glow-line`, de 1 a 3px, separando seções e emoldurando painéis.
- Cards de serviço com foto: grade com a quadra em destaque (2 linhas) e os outros quatro em 2×2 no desktop; no celular, uma coluna. Cada card tem foto noturna, véu escuro embaixo, ícone de linha num quadrado de 48px com borda `accent`, título em 2 linhas (a segunda em `accent`), descrição curta e "Saiba mais →".
- Recorte inclinado (cerca de 12°) só na foto do bloco Sobre, com a frase de impacto por cima.
- Títulos em Saira 800 itálico e caixa alta (`display-xl`, `display-lg`), com a segunda linha ou a palavra-chave em `accent`. Eles são contidos, em 2 linhas: quem domina a tela é a foto.
- Ícones de linha em `accent` ao lado de títulos curtos de duas linhas, a segunda em `accent`.
- Botões com cantos `radius-md`. O de orçamento no topo leva contorno laranja e um ícone de calculadora.
- Nada de gradientes coloridos ou brilho em cards: o brilho fica só nas linhas de luz e nos botões laranja.

## Marca

- A marca é o logotipo GRS: letras largas em cinza aço (`steel`) com um paralelogramo em bronze (`bronze`) dentro do R. O descritor "Indústria Metalúrgica" fica abaixo, entre dois traços em bronze.
- Use sempre os SVGs de `public/brand/`. Nunca redesenhe nem recrie a marca em texto.
  - `grs-wordmark.svg`: só "GRS". Topo do site e usos pequenos, sobre `bg` ou `surface`.
  - `grs-logo.svg`: GRS com o descritor. Rodapé, tela de carregamento e usos grandes, sobre `bg` ou `surface`.
  - `grs-wordmark-grafite.svg` e `grs-logo-grafite.svg`: sobre fundos claros.
  - `grs-logo-branco.svg`: uma cor só, sobre fotos escuras.
- O monograma (G e R entrelaçados, com o paralelogramo bronze) é a marca reduzida. Use onde o wordmark não cabe: favicon, ícone do site no celular, avatar de redes sociais, selo em fotos e marca d'água nas cenas 3D.
  - `grs-monograma-escuro.svg`: sobre `bg` e `surface` (a parte inferior do G em `line-strong`, para aparecer no escuro).
  - `grs-monograma.svg`: as cores originais, sobre fundo claro.
  - `grs-monograma-branco.svg`: uma cor só, sobre fotos.
  - `grs-icone-512.png` e `grs-icone-180.png`: o monograma sobre `bg`, prontos para favicon e ícone de tela inicial.
- Nunca use o monograma e o wordmark lado a lado: é um ou outro.
- No topo do site, use `grs-wordmark.svg` com 28px de altura no celular e 36px no desktop. Abaixo de 200px de largura o descritor fica ilegível: use o wordmark.
- Deixe livre ao redor da marca pelo menos a altura do paralelogramo bronze.
- Nunca aplique a versão cinza sobre fundo claro (contraste de 1,8:1): use a grafite.
- Não mude as cores, não estique, não aplique sombra, brilho ou contorno.
- No texto, escreva "GRS" sempre em caixa alta; no texto corrido, "a GRS".
- Os traços ao lado do descritor dão origem ao rótulo com traço (`grs-eyebrow--rule`) e às linhas de luz do site, que no site são laranja (`accent`).

## Conteúdo e voz

- Fale com "você". Frases curtas, verbos de ação: projetamos, fabricamos, montamos, entregamos.
- Seja técnico sem jargão. Escreva "estrutura de aço para cobertura", não "solução estrutural metálica de alto desempenho".
- Use números reais quando houver (obras entregues, anos, prazos). Nunca invente números.
- Mostre que a GRS atende online e vai até a obra: "Atendemos no Paraná e em São Paulo". Não destaque endereço físico.
- Títulos de hero e de página: caixa alta em `display-xl` ou `display-lg`. Títulos de bloco (`heading`) e o resto: só a primeira letra maiúscula.
- Rótulos (`label`): caixa alta, com `//` em `accent` antes: "// Serviços".
- Sem emoji. Sem pontos de exclamação.
- O site tem português (padrão) e inglês. Todo texto de interface sai de arquivos de tradução; nunca escreva texto direto no componente.

Exemplos de texto:
- Hero: "SOLUÇÕES COMPLETAS / PARA GRANDES PROJETOS" + "Quadras, pistas de skate, academias de parkour, estruturas metálicas e corte a laser, do projeto à entrega."
- Botões: "Solicitar orçamento", "Ver projetos", "Falar no WhatsApp".
- Confirmação: "Recebemos seu pedido. Vamos responder pelo WhatsApp."

## Cor

- Fundo de página sempre `bg`. Cards e faixas de destaque em `surface`; campos e hover em `surface-raised`.
- Texto principal em `ink`; secundário em `ink-muted`. Ambos passam de 4,5:1 sobre `bg`, `surface` e `surface-raised`.
- `accent` é o laranja da marca, tirado da referência do cliente. Use em: botões de orçamento, linhas de luz com brilho, ícones de linha, a palavra-chave dos títulos, `//` dos rótulos e foco de teclado.
- `bronze` existe só dentro da logo. Nunca use em interface.
- Texto sobre laranja é sempre `on-accent`, nunca branco.
- `line` é só decorativa (divisórias, borda de card). Borda de campo e de botão secundário é `line-strong` (3:1 ou mais).
- `steel` é o cinza das letras da logo. Use em detalhes metálicos: ícones, números grandes da faixa de credibilidade, material de aço nas cenas 3D.
- `danger` só em erro de formulário, sempre com texto explicando o problema.
- Sem gradientes decorativos. O brilho vem de `glow-line`, nas linhas de luz, e de `glow-accent`, no hover dos botões laranja. Sobre fotos, um véu escuro de `bg` garante a leitura do texto.

## Tipografia

- Três famílias, guardadas no próprio site (ADR 0015): Saira (títulos, 700 normal e 800 itálico), Barlow (texto) e IBM Plex Mono (rótulos). Carregue com `display=swap`.
- A Saira tem curvas quadradas, com laterais retas e cantos arredondados, que repetem o G e o S da logo. O itálico pesado vem da referência do cliente.
- `display-xl` só no hero. `display-lg` em frases de impacto e títulos de seção grandes. `heading` (sem itálico) em títulos de bloco.
- `title` para nomes de projeto e de serviço. `body` para texto corrido, com linhas de até 68 caracteres. `body-sm` para legendas e apoio.
- `label` para rótulos, filtros e fichas técnicas.
- Os tamanhos dos tokens são os de desktop. No código, títulos usam `clamp()`: `display-xl` de 28px a 46px, `display-lg` de 28px a 40px, `heading` de 24px a 30px. Texto (`body`) fica entre 16px e 17px.
- Um recurso de contraste permitido: uma palavra do título em itálico de Barlow, em `ink-muted`.

## Espaço e layout

- Pense primeiro no celular. Pontos de quebra: 640px (celular grande), 768px (tablet), 1024px (notebook), 1440px (tela grande).
- Conteúdo com largura máxima de 1280px. Margem lateral `space-3` no celular e `space-5` a partir de 1024px.
- Grade de 4 colunas no celular, 8 no tablet e 12 no desktop, com gap `space-3` no celular e `space-4` no desktop.
- Entre seções, `space-6` no desktop e `space-5` no celular. Dentro de uma seção, blocos separados por `space-5`.
- `radius-md` em botões e cards; imagens com canto reto (`radius-none`). `radius-sm` só em campos e tags. `radius-pill` só no botão flutuante de WhatsApp.
- Área de toque mínima de 44px em tudo que é clicável.

## Imagens

- Fotos reais de obra: montagem, solda, estrutura pronta, detalhe de acabamento. Alto contraste, tons escuros, luz quente quando houver.
- Proporções: 4:3 em cards, 16:9 ou tela cheia em heros, 1:1 em detalhes.
- Sem banco de imagens, sem pessoas posando, sem fotos de fachada.
- Toda imagem tem `alt` descrevendo a obra.

## Movimento e 3D

- Movimento serve para mostrar construção: peças que se encaixam, linhas de luz que acendem. Entradas de 300 a 600ms, sem quicar.
- As cenas 3D (modelos do SketchUp convertidos em glTF) usam materiais de aço em `steel`, luz quente em `accent` e fundo `bg`.
- Respeite `prefers-reduced-motion`: sem parallax, sem 3D animado, só imagem estática.
- O 3D nunca bloqueia o texto nem o botão de orçamento.

## Iconografia

- Ícones de linha da biblioteca Lucide, traço de 1.5px, de 20px a 40px, em `accent` (destaque, como nos serviços e diferenciais) ou `steel`.
- Ícones sempre acompanhados de texto, exceto no botão flutuante de WhatsApp (que leva `aria-label`).
- Sem emoji e sem ícones preenchidos.

## Acessibilidade

- Foco de teclado: contorno sólido de 2px em `accent` (laranja), com 2px de afastamento. Visível em todo elemento interativo.
- Contraste mínimo de 4,5:1 para texto e 3:1 para bordas de controle e ícones com significado.
- Erros de formulário aparecem em texto ao lado do campo, não só pela cor.


## Padrões aprovados no mockup

- **Topo:** wordmark à esquerda, links no centro e "Solicitar orçamento" (`grs-btn--outline` com ícone de calculadora) à direita. O link da página atual fica em `accent` com uma borda inferior de 2px; os outros links reservam a mesma borda transparente, para nada pular. Sem ícone e sem brilho no link ativo. No celular, menu em tela cheia atrás de um botão de 44px.
- **Hero:** foto de obra entregue em tela cheia com véu escuro da esquerda para a direita (no celular, de cima para baixo); título `display-xl` em 2 linhas (máximo de 760px de largura), linha de apoio, e os botões "Solicitar orçamento" (primário) e "Conheça nossos serviços" (contorno). Termina com uma linha de luz de 3px em `accent`.
- **Fundo do hero em carrossel** (aprovado em dezembro de 2026; mockup "Hero E · Carrossel"):
  - Só a foto muda. Título, texto e botões ficam fixos; nunca um slide com mensagem ou botão próprio.
  - De 2 a 4 fotos no mesmo estilo (noite, luz quente, aço aparente). A primeira é a mais forte, hoje a do skate. Ordem: pistas de skate, quadras, estruturas metálicas, condomínios. Com uma foto só, o hero fica fixo e sem indicadores; uma foto fora do padrão sai do carrossel.
  - Troca a cada 4 segundos, com fade de cerca de 1 segundo: a foto nova surge por cima da anterior, que continua inteira embaixo, para a tela não escurecer no meio. Sem deslizar, sem zoom.
  - Indicadores: só tracinhos de 48 × 3px no canto inferior esquerdo, sem nome nem número visíveis. O atual em `accent` com `glow-line`, os outros em `line-strong`. Cada um é um `<button>` com área de 44px e `aria-label` ("Mostrar foto 2: Quadras"); clicar mostra a foto e para a troca automática. É o jeito de pausar no celular, onde não há mouse (WCAG 2.2.2).
  - Pausa com o mouse sobre os indicadores (não sobre o hero todo, que ocupa quase a tela inteira e deixaria a foto parada), com o foco do teclado dentro dele e com a aba em segundo plano (`document.visibilityState`).
  - Com `prefers-reduced-motion: reduce`, fica só a primeira foto, fixa.
  - A primeira foto carrega com `fetchpriority="high"`; as outras só depois do evento `load`. O carrossel nunca atrasa o título nem o botão de orçamento.
  - Um componente só (`HeroCarousel` em `components/ui` ou `sections/Hero`) que recebe a lista de fotos: com 1 foto vira imagem fixa.
- **WhatsApp flutuante:** círculo de 56px em `accent` com ícone em `on-accent`, sempre no canto inferior direito, a `clamp(16px, 2.5vw, 40px)` da borda e acima da área segura do celular. Sombra escura mais um anel de 4px de `accent` a 18%. Tem `aria-label="Falar no WhatsApp"`. Não cobre texto nem botões: em telas estreitas, a seção final ganha espaço embaixo.
- **Obras entregues:** filtros em botões pequenos (o ativo em `accent` cheio), só das categorias que têm obra, para nenhum filtro dar em tela vazia; cards 4:3 com ficha `// Categoria · Cidade · Ano` e nome abaixo da foto.
- **Como trabalhamos:** 4 passos com número grande em Saira itálico `accent`, linha de 2px no topo de cada passo (a do primeiro em `accent`).
- **Convite final:** faixa em `surface` entre duas linhas de luz, título em 2 linhas e os botões "Solicitar orçamento" e "Falar no WhatsApp".

## No código

As classes do Tailwind são geradas de `design/tokens/tokens.json` por `npm run tokens` (ADR 0003). As cores padrão do Tailwind ficam desligadas: só existem as da marca.

| Token | Classe |
| --- | --- |
| `bg`, `surface`, `surface-raised` | `bg-bg`, `bg-surface`, `bg-surface-raised` |
| `bg-deep` (rodapé), `surface-low` (bloco Sobre) | `bg-bg-deep`, `bg-surface-low` |
| `ink`, `ink-muted`, `steel` | `text-ink`, `text-ink-muted`, `text-steel` |
| `accent`, `accent-strong`, `on-accent` | `bg-accent`, `hover:bg-accent-strong`, `text-on-accent`, `border-accent` |
| `line`, `line-strong`, `danger` | `border-line`, `border-line-strong`, `text-danger` |
| Estilos de texto | `display-2xl` (só o título do orçamento), `display-xl`, `display-lg`, `heading`, `card-title`, `card-title-lg`, `step-number` (só os passos de Como trabalhamos), `title`, `body`, `body-sm`, `label` |
| Famílias | `font-display`, `font-sans`, `font-mono` |
| Cantos | `rounded-none`, `rounded-sm`, `rounded-md`, `rounded-pill` |
| Sombras | `shadow-glow-accent`, `shadow-glow-line`, `shadow-glow-soft` (orçamento no topo e faixa do convite final), `shadow-fab` (só o WhatsApp flutuante) |
| Véus sobre fotos | `scrim-hero`, `scrim-top`, `scrim-card`, `scrim-side` |
| Recorte inclinado do Sobre | `lg:clip-slant` |
| Ponto da foto que nunca é cortado | `focal-*`, uma por foto (ex.: `focal-hero-skate`) |
| Espaços | escala do Tailwind: space-1 = `1`, space-2 = `2`, space-3 = `4`, space-4 = `6`, space-5 = `12`, space-6 = `24` (ex.: `px-4 lg:px-12`, `py-12 lg:py-24`) |
| Largura do conteúdo | `max-w-site` (1280px) |
| Pontos de quebra | `sm` 640, `md` 768, `lg` 1024, `xl` 1440 |

- `bronze` não vira classe: só existe dentro dos SVGs da logo.
- As fontes ficam no próprio site (`resources/css/fontes.css`, ADR 0015), com `preload` das duas da primeira tela no `app.blade.php`.
- Os componentes de referência (`design/components/`) mostram as classes CSS do design system. No React, eles viram componentes em `resources/js/components/ui/` com as mesmas variantes e regras.
- Ícones: `lucide-react`, sempre pelo componente `Icon` (traço de 1,5). Bola, skate, corte a laser e WhatsApp não têm equivalente no Lucide e estão em `components/ui/icones.ts`, com os traços do mockup.
- Logos e ícones do site: `public/brand/`. Fotos: `resources/images/` (passam pelo Vite, que gera WebP e tamanhos).
