# app/Infrastructure — o Laravel e os fornecedores

- Implementa as portas da aplicação e os repositórios do domínio. O nome leva a tecnologia: `EloquentPedidoDeOrcamentoRepositorio`, `TurnstileVerificadorDeCaptcha`, `EmailNotificadorDePedido`.
- Models Eloquent do site ficam em `Persistencia/Eloquent/Models`. O repositório converte model ↔ entidade do domínio; o model nunca sai daqui (exceto para o Filament).
- Toda ligação porta → implementação fica no `AppServiceProvider` (`$this->app->bind(...)`).
- Configuração vem de `config/grs.php`, que lê o `.env`. Nunca `env()` fora de `config/`.
- Chamadas externas (Turnstile, e-mail) com timeout e tratamento de erro; falha do fornecedor vira exceção do domínio ou da aplicação, nunca resposta 500 crua.
- Teste de feature com o fornecedor falso (`Http::fake`, `Mail::fake`, `Storage::fake`).
