# resources/js — front em React + Inertia

- Camadas: `pages → layouts/sections → components/ui → lib`. O ESLint barra import na direção errada.
- **Antes de montar uma tela, abra o mockup** (`design/mockups/capturas/` e `design/mockups/source/*.dc.html`). Copie medidas e hierarquia de lá, traduzindo para as classes de token.
- Só classes de token: `bg-surface`, `text-accent`, `display-xl`, `rounded-md`, `shadow-glow-line`, espaços da escala (`px-4 lg:px-12`). Sem `#hex`, sem `w-[37px]`, sem `style={{}}`. Falta um valor? Crie o token em `design/tokens/tokens.json` e rode `sail npm run tokens`.
- Todo texto vem de `useT()` (arquivos em `lang/`). Nenhuma string visível escrita no componente.
- Props tipados com os tipos de `types/` (gerados ou escritos a partir do que o controller envia). Sem `any`.
- Mobile first: escreva a classe do celular e amplie com `md:` e `lg:`. Alvo de toque mínimo de 44px (`min-h-11`).
- Imagens com `alt`, `width` e `height`; a do hero com `fetchpriority="high"`, as outras com `loading="lazy"`.
- 3D só em `three/`, importado com `lazy()`. Até a fase 3, use a foto do mockup.
- Use a skill `nova-secao` para criar uma seção.
