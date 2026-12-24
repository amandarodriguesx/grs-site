# GRS — site

Site da **GRS Indústria Metalúrgica**: portfólio de obras entregues com pedido de orçamento sempre a um clique. Português e inglês, Paraná e São Paulo.

Este repositório começou como o **kit de partida** do projeto: tudo o que foi decidido no planejamento (brief, design system, mockups aprovados, arquitetura, regras e verificações), pronto para o Claude Code montar o Laravel em cima.

## Como começar

1. Prepare a máquina (Windows + WSL2 + Docker Desktop): [docs/06-ambiente.md](docs/06-ambiente.md).
2. Clone dentro do Ubuntu e abra no PhpStorm.
3. No terminal do PhpStorm (Ubuntu), rode `claude` na pasta do projeto e cole:

   > Leia o CLAUDE.md e a seção "Fase 0b" de docs/07-roadmap.md. Execute a fase 0b. Comece me mostrando o plano. Não implemente nenhuma tela ainda.

4. Ao fim de cada fase, siga o prompt da próxima em [docs/07-roadmap.md](docs/07-roadmap.md).

## O que tem aqui

| Pasta ou arquivo | Conteúdo |
| --- | --- |
| `CLAUDE.md` | Regras do projeto para o Claude Code (e para qualquer pessoa) |
| `docs/` | Brief, design system, arquitetura, segurança, 3D, ambiente, roadmap, textos, pendências e ADRs |
| `design/tokens/tokens.json` | Fonte única de cores, tipos, cantos e sombras |
| `design/mockups/` | Capturas e código-fonte dos mockups aprovados (home e orçamento, desktop e celular) |
| `design/components/` | Componentes de referência do design system (CSS e regras) |
| `public/brand/` | Logos e monograma em SVG, ícones do site em PNG |
| `resources/images/` | Fotos do hero, dos serviços, do bloco Sobre e das obras (**ilustrativas**) |
| `scripts/build-tokens.mjs` | Gera o CSS do Tailwind a partir dos tokens |
| `tooling/eslint/grs-rules.js` | Regras de camadas e de tokens do front |
| `tests/Arch/`, `deptrac.yaml`, `phpstan.neon`, `pint.json` | Regras do backend verificadas no build |
| `.claude/` | Hooks, skills (`novo-caso-de-uso`, `nova-secao`, `novo-adr`) e o agente `revisor-arquitetura` |
| `.github/` | CI que bloqueia o merge, Dependabot |

## Links do planejamento

- Brief: https://claude.ai/artifact/5ddsSKXBpYwyjNKbVAQLHF
- Design system: https://claude.ai/artifact/7Lt1ZRB3m9wJLnrWXefRvp
- Mockups: https://claude.ai/artifact/FonP5Rq4iKvdun4kpua94c

Os links são privados da conta de quem planejou. O conteúdo de todos eles está copiado neste repositório.

## Antes de publicar

As fotos de obras, os nomes `[Nome da obra]`, `[Cidade]`, `[Ano]` e os contatos `[WhatsApp]`, `[e-mail]`, `[prazo]` são provisórios. A lista completa está em [docs/09-decisoes-em-aberto.md](docs/09-decisoes-em-aberto.md).
