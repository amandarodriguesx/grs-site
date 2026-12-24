# Design

| Pasta | O quê |
| --- | --- |
| `tokens/tokens.json` | Fonte única dos valores. `tokens.css` é a versão CSS original do design system, só de referência: no site, use o gerado por `npm run tokens`. |
| `components/` | Componentes de referência (Button, Eyebrow, ProjectCard) com o CSS em `bundle.css`. No site, viram componentes React em `resources/js/components/ui/`. |
| `mockups/capturas/` | Imagens dos mockups aprovados pelo cliente em 24/12/2026 (home no celular e no desktop, orçamento). |
| `mockups/source/` | O código dos mockups. `Main.dc.html` é a home (a prop `compact` liga o layout de celular), `Orcamento.dc.html` é o formulário em 3 passos com a validação. Use para copiar medidas, textos e comportamento. Não são páginas para rodar no site; as imagens neles apontam para o servidor dos mockups, e as mesmas fotos estão em `resources/images/`. |

Regras de uso: `docs/02-design-system.md`.
