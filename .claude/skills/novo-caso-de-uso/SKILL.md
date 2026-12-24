---
name: novo-caso-de-uso
description: Cria um caso de uso no backend da GRS (domínio, aplicação, infraestrutura, controller e testes) no padrão das camadas. Use ao implementar qualquer ação do sistema, como enviar um pedido de orçamento, listar projetos ou mudar o status de um pedido.
---

# Novo caso de uso

Siga a ordem. Cada passo tem teste antes de seguir.

1. **Nomeie a ação** como o cliente falaria, em português sem acento, verbo no infinitivo: `EnviarPedidoDeOrcamento`, `ListarProjetos`, `MarcarPedidoComoRespondido`. Escolha a área: `Orcamento`, `Portfolio` ou `Catalogo`.
2. **Domínio** (`app/Domain/<Area>/`): crie ou ajuste entidades e objetos de valor (`final readonly`, validação no construtor) e a interface do repositório, se precisar. Teste de unidade em `tests/Unit/Domain/<Area>/`.
3. **Aplicação** (`app/Application/<Area>/<Acao>/`):
   - `<Acao>.php`: `final readonly class`, dependências por interface no construtor, um método `executar(<Entrada>): <Saida>`.
   - DTO de entrada e de saída, `final readonly`, com nomes do domínio (ex.: `DadosDoPedido`, `PedidoEnviado`).
   - Portas novas em `app/Application/<Area>/Portas/` (interfaces).
   - Teste de unidade com implementações falsas em memória das portas e do repositório.
4. **Infraestrutura** (`app/Infrastructure/...`): implemente as portas e o repositório com o prefixo da tecnologia (`Eloquent...`, `Email...`). Ligue no `AppServiceProvider`. Migration se precisar.
5. **Interface**:
   - `app/Http/Requests/<Acao>Request.php` com as regras de validação e um método `paraDados(): <Entrada>`.
   - Controller fino: recebe o Request, chama `executar`, responde (Inertia ou redirect). Rotas nos dois idiomas (ADR 0005).
   - Teste de feature em `tests/Feature/` cobrindo caminho feliz, validação e o rate limit, se houver.
6. **Verifique**: `./vendor/bin/sail composer check`. Os testes de arquitetura dizem se alguma camada vazou.

Nunca: Eloquent ou `Request` dentro do caso de uso, `DB::` no controller, `env()` fora de `config/`, regra de negócio no Filament.

Referência completa: `docs/03-arquitetura.md`.
