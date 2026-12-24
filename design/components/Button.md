# Button

Botão de ação em quatro variantes: primário para pedir orçamento, contorno laranja para chamadas fortes, secundário para navegar e link para ações leves.

**O que o consumidor fornece:** o texto do botão, o destino (`href`) ou a ação, e opcionalmente a seta `→` dentro de `<span class="grs-btn__arrow" aria-hidden="true">`.

**Classes:** `grs-btn` mais uma variante: `grs-btn--primary`, `grs-btn--outline`, `grs-btn--secondary` ou `grs-btn--ghost`.

**Quando usar**
- `grs-btn--primary` só para "Solicitar orçamento" e o envio do formulário. Um por área visível da tela.
- `grs-btn--outline` para chamadas fortes que não são o orçamento, como "Conheça nossos serviços" no hero, e para o botão de orçamento do topo. Contorno em `accent`, brilho `glow-accent` no hover.
- `grs-btn--secondary` para a segunda ação ao lado do primário, como "Ver projetos".
- `grs-btn--ghost` para links de seção, como "Ver todos os projetos →".

**Faça**
- Use verbos no infinitivo e textos curtos: "Solicitar orçamento", "Ver projetos", "Falar no WhatsApp".
- Mantenha a altura mínima de 48px, que garante área de toque no celular.
- No celular, deixe o botão primário com largura total em formulários e no hero.

**Não faça**
- Use sempre `radius-md` (6px): nem canto reto, nem pílula.
- Não coloque texto branco sobre laranja: o texto do primário é `on-accent`.
- Não use dois botões primários lado a lado.
