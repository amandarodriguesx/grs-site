# 0011 — Serviços e obras provisórios atrás de uma interface

- **Status:** aceita (decisão 1 de `docs/planos/fase-1.md`)
- **Data:** 2026-12-27

## Contexto

A home da fase 1 mostra serviços e obras, mas o painel que os cadastra é da fase 2. O formato dos campos em dois idiomas também só será escolhido lá. Criar as tabelas agora seria adivinhar.

## Decisão

- O domínio declara a interface (`Catalogo\ServicoRepositorio` e `Portfolio\ProjetoRepositorio`).
- Até a fase 2, a implementação lê uma lista fixa em `app/Infrastructure/Provisorio`.
- Casos de uso, controller e front não sabem de onde os dados vêm.

## Consequências

- Na fase 2, muda a implementação ligada no `AppServiceProvider`, e a pasta `Provisorio` é apagada.
- Mudar um texto de serviço até lá exige mexer no código.
- As fotos das obras e as fotos e os ícones dos serviços ficam no front (`resources/js/sections/obras.ts` e `servicos.ts`), ligados pelo código. Na fase 2, a foto passa a vir do painel.

## Alternativas consideradas

- **Tabela com seeder, como dizia o roadmap:** a migration mudaria na fase 2.
- **Lista escrita no React:** o orçamento também precisa dos serviços, no servidor.
