# 0009 — ESLint e Vite em vez do Vite+ do starter kit

- **Status:** proposta
- **Data:** 2026-12-24

## Contexto

O starter kit oficial de React passou a usar o Vite+ (Vite, Oxlint e formatador num pacote só) e PHPUnit. As regras de camadas e de tokens deste projeto (`tooling/eslint/grs-rules.js`) são regras de ESLint, e os testes de arquitetura (`tests/Arch`) são do Pest.

## Decisão

- Usar Vite 8 e ESLint 10 diretamente, sem o Vite+.
- Usar Pest 5 no lugar do PHPUnit puro.
- Criar o projeto a partir do branch `main` do starter kit: a versão publicada no Packagist ainda é a do Laravel 12.
- Manter o TypeScript na 6.0 enquanto o `typescript-eslint` não aceitar a 7.

## Consequências

- As regras 6, 7 e 8 do `CLAUDE.md` continuam verificadas no CI sem reescrita.
- O `eslint.config.js` e o `vite.config.ts` são nossos: atualizações do starter kit nessa parte não se aplicam.
- O ESLint é mais lento que o Oxlint, o que não pesa num projeto deste tamanho.

## Alternativas consideradas

- **Vite+ com Oxlint:** mais rápido e igual ao starter kit, mas exigiria outra forma de verificar as camadas do front.
- **Os dois juntos:** duas ferramentas de lint para manter, sem ganho claro.
