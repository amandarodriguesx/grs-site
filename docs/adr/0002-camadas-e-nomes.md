# 0002 — Camadas do backend e linguagem do domínio

- **Status:** aceita
- **Data:** 2026-12-24

## Contexto

O projeto é "faz e testa": layout, fornecedores e 3D vão mudar. O código precisa aguentar troca sem efeito cascata, e boa parte dele será escrita pelo Claude Code, que precisa de regras claras e verificáveis.

## Decisão

- Quatro camadas: **Domain** (PHP puro), **Application** (casos de uso e portas), **Infrastructure** (Laravel, Eloquent, e-mail, Turnstile, arquivos) e **Interface** (`app/Http` e `app/Filament`). Dependências apontam para dentro.
- As regras são verificadas por Pest arch (`tests/Arch`) e deptrac (`deptrac.yaml`), e o CI falha se quebrarem.
- O Filament pode usar os models Eloquent direto, porque é assim que ele funciona; ações que mudam regra de negócio chamam um caso de uso.
- **Nomes do domínio em português sem acento**, como o cliente fala (`PedidoDeOrcamento`, `EnviarPedidoDeOrcamento`, `executar`). Repositórios e portas também (`PedidoDeOrcamentoRepositorio`, `NotificadorDePedido`). Termos do framework ficam em inglês (`Controller`, `Request`, `Middleware`).

## Consequências

- Regras de negócio testáveis sem banco e sem Laravel.
- Mais arquivos por funcionalidade (entrada, saída, porta, implementação). As skills `novo-caso-de-uso` e `nova-secao` mantêm o padrão.
- Mistura de português e inglês nos nomes, com fronteira clara: o que é do negócio está em português.

## Alternativas consideradas

- **Laravel padrão (tudo em models e controllers):** mais rápido no começo, mas regra de negócio espalhada e difícil de testar e trocar.
- **Tudo em inglês:** comum, mas afasta o código da conversa com o cliente.
