---
name: nova-secao
description: Cria uma seção ou componente de página no front da GRS (React + Inertia) a partir dos mockups aprovados, usando só os tokens do design system e textos traduzidos. Use ao montar qualquer bloco visual do site, como hero, grade de serviços, obras entregues ou formulário de orçamento.
---

# Nova seção do site

1. **Abra o mockup**: a captura em `design/mockups/capturas/` e o trecho correspondente em `design/mockups/source/Main.dc.html` (ou `Orcamento.dc.html`). Anote hierarquia, medidas, textos e o comportamento no celular (o mockup tem a prop `compact` para o celular).
2. **Leia as regras visuais** em `docs/02-design-system.md` (seções "Estilo", "Padrões aprovados no mockup" e "No código").
3. **Separe as peças**:
   - Peças reutilizáveis sem regra de negócio vão para `resources/js/components/ui/` (ex.: `ServiceCard`). Confira se já existem antes de criar.
   - A seção vai para `resources/js/sections/<Nome>.tsx` e só combina peças de UI com os dados recebidos por props.
4. **Props tipados** a partir do que o controller envia (`resources/js/types/`). Nada de dados fixos no componente, exceto estrutura.
5. **Textos** pelo `useT()`. Chaves novas em `lang/pt_BR/<grupo>.php` e `lang/en/<grupo>.php`, com os textos de `docs/08-conteudo.md`.
6. **Estilo só com classes de token** e a escala de espaços. Celular primeiro, depois `md:` e `lg:`. Se faltar um valor, crie o token em `design/tokens/tokens.json` e rode `sail npm run tokens`.
7. **Acessibilidade**: título com o nível certo (`h2` por seção), `alt` nas fotos, foco visível, alvos de 44px, ícones decorativos com `aria-hidden`.
8. **Teste** com Vitest e Testing Library: renderiza com props de exemplo e encontra os textos e links principais.
9. **Confira no navegador** em 390px e 1440px, comparando lado a lado com a captura do mockup. Depois `./vendor/bin/sail npm run check`.
