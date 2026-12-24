# app/Application — casos de uso

- Um caso de uso por ação do sistema, numa pasta própria: `Orcamento/EnviarPedidoDeOrcamento/{EnviarPedidoDeOrcamento,DadosDoPedido,PedidoEnviado}.php`.
- Classe `final readonly`, dependências pelo construtor (só interfaces), um método público `executar(Entrada): Saida`.
- Entrada e saída são DTOs `final readonly` com tipos primitivos ou objetos de valor do domínio. Nunca `Request`, `array` solto ou model Eloquent.
- O que o caso de uso precisa do mundo de fora vira uma **porta** (interface) em `<Area>/Portas`: `NotificadorDePedido`, `VerificadorDeCaptcha`.
- Só depende de `app/Domain`. Nada de Laravel (nem `Log`, nem `DB::transaction`: se precisar, crie a porta).
- Teste de unidade com implementações falsas das portas, em `tests/Unit/Application`.
- Use a skill `novo-caso-de-uso` para criar um.
