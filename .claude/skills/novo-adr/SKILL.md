---
name: novo-adr
description: Registra uma decisão de arquitetura, biblioteca, serviço externo ou exceção a uma regra do projeto GRS como ADR em docs/adr. Use sempre que for instalar um pacote novo relevante, escolher um fornecedor, mudar uma regra das camadas ou abrir uma exceção.
---

# Novo ADR

1. Veja o maior número em `docs/adr/` e use o próximo, com 4 dígitos: `0009-titulo-curto.md`.
2. Copie `docs/adr/0000-modelo.md` e preencha: contexto (o problema e o que limita), decisão (frases afirmativas), consequências (o que fica fácil, o que fica difícil, o que muda no código) e alternativas consideradas.
3. Status `proposta` até a responsável pelo projeto aprovar; depois `aceita`.
4. Se a decisão substitui outra, marque a antiga como `substituída por NNNN`.
5. Atualize o que a decisão afeta: `CLAUDE.md`, `docs/03-arquitetura.md`, configs de verificação, `docs/09-decisoes-em-aberto.md`.
6. Escreva em português, curto: uma página no máximo.
