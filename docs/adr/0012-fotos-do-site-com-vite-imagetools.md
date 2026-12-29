# 0012 — Fotos do site geradas no build com vite-imagetools

- **Status:** aceita (instalação aprovada em 27/12/2026)
- **Data:** 2026-12-27

## Contexto

As fotos originais têm de 120 a 420 KB, e a meta é LCP abaixo de 2,5 s no celular. Cada foto precisa de vários tamanhos em AVIF e WebP, com JPG de reserva.

## Decisão

- O `vite-imagetools` gera os tamanhos no build, a partir de `resources/images/`. Só o original fica no Git.
- Qualidade 75 em todos os formatos. No padrão do pacote (50 em AVIF) a perda era visível nas fotos noturnas.
- `lib/foto.ts` monta o tipo `Foto`, e o componente `Imagem` escreve o `<picture>`.
- O ponto que não pode ser cortado em cada foto é um token `focal-*`.

## Consequências

- O primeiro build fica mais lento; os seguintes usam o cache em `node_modules/.cache/imagetools`.
- O pacote traz o `sharp`, que tem binário próprio para cada sistema. Roda só no build, nunca no servidor do site.
- Fotos enviadas pelo painel não passam por aqui: as versões menores delas serão decididas na fase 2.

## Alternativas consideradas

- **Gerar os tamanhos à mão:** cada troca de foto viraria uma tarefa repetida e fácil de esquecer.
- **Serviço externo de imagens:** custo, mais um fornecedor e mais uma origem na CSP.
