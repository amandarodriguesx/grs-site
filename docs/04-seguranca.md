# Segurança e LGPD

O site guarda dados pessoais (nome, WhatsApp, e-mail, fotos do local) e tem um painel com acesso a eles. Estas regras valem desde a primeira versão.

## Formulário de orçamento

| Ameaça | Proteção | Onde |
| --- | --- | --- |
| Robô enviando pedidos | Cloudflare Turnstile invisível, verificado no servidor antes de qualquer gravação | porta `VerificadorDeCaptcha`, `TurnstileVerificadorDeCaptcha` |
| Excesso de envios | Rate limit: 5 pedidos por hora por IP e 3 por hora por telefone. Erro de preenchimento não conta | `LimiteDeEnvios`, middleware `throttle:orcamento`; números em `config/grs.php` |
| Dados inválidos | Validação no servidor com FormRequest; a validação do React é só conforto | `EnviarPedidoDeOrcamentoRequest` |
| Arquivo malicioso | Só JPG, PNG e WebP, checados pelo conteúdo (não pela extensão); até 5 fotos de 8 MB; até 50 megapixels; nome trocado por UUID; imagem regravada para remover metadados (ADR 0013) | `RegravadorDeFoto` |
| Foto exposta na internet | Disco privado (`storage/app/private/pedidos`), fora de `public/`. O painel mostra por URL assinada e temporária | `DiscoPrivadoArmazenamentoDeFotos` |
| Injeção no e-mail | E-mail para a GRS em Markdown do Laravel, que escapa tudo; nunca HTML montado com texto do visitante. `Markdown::withSecuredEncoding()` impede que o texto vire link | `NovoPedidoDeOrcamento` |
| Dado pessoal na fila, no log ou na sessão | Na fila vai só o código do pedido; os erros não repetem o que foi digitado; erro de formulário não guarda os campos na sessão | `NovoPedidoDeOrcamento`, `bootstrap/app.php` |
| CSRF | Token CSRF do Laravel em todo POST (Inertia já envia) | padrão do framework |

## Painel (`/admin`)

- Sem cadastro público. Usuários criados por comando (`sail artisan grs:criar-admin`).
- Login com dois fatores (MFA do Filament por app autenticador) obrigatório.
- Bloqueio após 5 tentativas erradas por 15 minutos.
- Políticas (Policies) em todo recurso. Só administradores veem pedidos.
- Toda alteração de status de pedido fica registrada (quem, quando).

## Cabeçalhos e transporte

- HTTPS obrigatório em produção, com HSTS (`max-age=31536000; includeSubDomains`).
- CSP com `nonce` para os scripts do Vite e liberando só o necessário: `challenges.cloudflare.com` (Turnstile), `fonts.googleapis.com` e `fonts.gstatic.com` (fontes). Fica em `Content-Security-Policy-Report-Only` até a fase 4. O middleware `CabecalhosDeSeguranca` monta estes cabeçalhos, sem pacote, com uma política para o site e outra para o painel (ADR 0010).
- `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` sem câmera, microfone e geolocalização, `X-Frame-Options: DENY`.
- Cookies `Secure`, `HttpOnly`, `SameSite=Lax`.

## LGPD

- Aviso de privacidade em `/privacidade` e `/en/privacy`, com o que é coletado, para quê, por quanto tempo e o contato do responsável.
- Consentimento explícito no passo 3 do formulário (caixa não marcada por padrão). Sem consentimento, o pedido não é enviado.
- Guardar só o necessário. Pedidos e fotos são apagados automaticamente 24 meses depois do último contato (comando agendado `grs:limpar-pedidos-antigos`).
- O painel permite exportar e apagar os dados de um pedido a pedido do titular.
- Analytics sem cookies de rastreamento, ou com banner de consentimento se usar algum (decidir na fase 4).

## Código e dependências

- Segredos só em `.env` (nunca no Git). `.env.example` lista as chaves com valor vazio.
- `APP_DEBUG=false` em produção. Erros vão para o log, não para a tela.
- Dependabot semanal para Composer, npm e GitHub Actions. O CI roda `composer audit` e `npm audit --audit-level=high`.
- Sem `{!! !!}` no Blade e sem `dangerouslySetInnerHTML` no React. Se um dia for preciso, ADR explicando.
- Consultas sempre pelo Eloquent ou com parâmetros, nunca concatenando texto.

## Backups

- Banco e fotos dos pedidos com backup diário, guardado fora do servidor, por 30 dias (`spatie/laravel-backup`, definido junto com a hospedagem na fase 4).
- Teste de restauração antes do lançamento.
