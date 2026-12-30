# app/Domain — regras de negócio em PHP puro

- Nada de `Illuminate`, `Laravel`, `Carbon`, Eloquent, facades ou helpers (`now()`, `config()`, `__()`). Use `DateTimeImmutable` e valores recebidos de fora.
- Uma pasta por área: `Orcamento`, `Portfolio`, `Catalogo`, `Compartilhado`.
- Toda classe é `final`; objetos de valor são `final readonly` e se validam no construtor (estado inválido não existe).
- Entidades criadas por métodos nomeados (`PedidoDeOrcamento::novo(...)`), não por `new` com 10 argumentos.
- Repositórios aqui são **interfaces** (`PedidoDeOrcamentoRepositorio`). A implementação fica em `app/Infrastructure`.
- Erros são exceções próprias, que implementam `Compartilhado\ErroDeDominio`, com nome do problema (`TelefoneInvalido`) e sem o dado digitado na mensagem.
- Teste de unidade para cada regra, em `tests/Unit/Domain`, sem banco e sem Laravel.
