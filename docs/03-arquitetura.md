# Arquitetura

O código é separado em camadas, e as dependências sempre apontam para dentro: o domínio não conhece o Laravel, o front não conhece o banco. Isso permite trocar layout, fornecedor de e-mail ou cena 3D sem mexer na regra de negócio. É o "faz e testa" do brief, com custo baixo de troca.

As regras abaixo são verificadas por ferramentas (Pest arch, deptrac, PHPStan, ESLint). Se uma delas quebrar, o CI falha.

## Backend (Laravel)

```
app/
├── Domain/                 # PHP puro: entidades, objetos de valor, regras, interfaces de repositório
│   ├── Orcamento/          #   PedidoDeOrcamento, Contato, DetalhesDaObra, Telefone, PrazoDesejado, StatusDoPedido, PedidoDeOrcamentoRepositorio
│   ├── Portfolio/          #   Projeto, CategoriaDeProjeto, ProjetoRepositorio
│   ├── Catalogo/           #   Servico (as 5 frentes), ServicoRepositorio
│   └── Compartilhado/      #   Idioma, Slug, TextoTraduzido, Email
├── Application/            # Casos de uso: um por ação do sistema
│   ├── Orcamento/
│   │   ├── EnviarPedidoDeOrcamento/
│   │   │   ├── EnviarPedidoDeOrcamento.php        # o caso de uso (classe final, método executar)
│   │   │   ├── DadosDoPedido.php                  # entrada (DTO imutável)
│   │   │   └── PedidoEnviado.php                  # saída
│   │   └── Portas/                                # interfaces que a aplicação precisa do mundo de fora
│   │       ├── VerificadorDeCaptcha.php
│   │       ├── NotificadorDePedido.php
│   │       └── ArmazenamentoDeFotos.php
│   └── Portfolio/ListarProjetos/ ...
├── Infrastructure/         # Implementa as portas e os repositórios com Laravel
│   ├── Persistencia/Eloquent/    # Models Eloquent + EloquentPedidoDeOrcamentoRepositorio
│   ├── Captcha/TurnstileVerificadorDeCaptcha.php
│   ├── Notificacao/EmailNotificadorDePedido.php
│   └── Armazenamento/DiscoPrivadoArmazenamentoDeFotos.php
├── Http/                   # Interface web
│   ├── Controllers/        #   finos: request validada → caso de uso → Inertia::render
│   ├── Requests/           #   FormRequest: validação de entrada
│   └── Middleware/         #   idioma, cabeçalhos de segurança
├── Filament/               # Painel /admin: projetos, serviços, pedidos
├── Models/User.php         # só o usuário do painel
└── Providers/AppServiceProvider.php   # liga cada porta à sua implementação
```

| Camada | Pode usar | Não pode usar |
| --- | --- | --- |
| Domain | só PHP e o próprio domínio | Laravel, Carbon, Eloquent, qualquer outra camada |
| Application | Domain | Laravel, Eloquent, Http, Infrastructure |
| Infrastructure | Domain, Application, Laravel, Models | Http, Filament |
| Http | Application, Domain, Laravel | Infrastructure, Models, `DB::` |
| Filament | tudo acima, incluindo os models Eloquent | regra de negócio própria: ações que mudam estado chamam um caso de uso |

### Nomes

- Domínio e casos de uso em **português sem acento**, como o cliente fala: `PedidoDeOrcamento`, `EnviarPedidoDeOrcamento`, `Projeto`, `executar()`.
- Termos técnicos do Laravel ficam em inglês: `Controller`, `Request`, `Middleware`, `ServiceProvider`.
- Repositórios: interface no domínio (`PedidoDeOrcamentoRepositorio`), implementação na infraestrutura com o prefixo da tecnologia (`EloquentPedidoDeOrcamentoRepositorio`).
- Portas: interface na aplicação com nome de papel (`NotificadorDePedido`), implementação com o prefixo do fornecedor (`EmailNotificadorDePedido`).

### Formato de um caso de uso

```php
<?php

declare(strict_types=1);

namespace App\Application\Orcamento\EnviarPedidoDeOrcamento;

use App\Application\Orcamento\Portas\NotificadorDePedido;
use App\Application\Orcamento\Portas\VerificadorDeCaptcha;
use App\Domain\Orcamento\PedidoDeOrcamento;
use App\Domain\Orcamento\PedidoDeOrcamentoRepositorio;

final readonly class EnviarPedidoDeOrcamento
{
    public function __construct(
        private VerificadorDeCaptcha $captcha,
        private PedidoDeOrcamentoRepositorio $pedidos,
        private NotificadorDePedido $notificador,
    ) {}

    public function executar(DadosDoPedido $dados): PedidoEnviado
    {
        $this->captcha->verificar($dados->tokenCaptcha, $dados->ip);

        $pedido = PedidoDeOrcamento::novo(/* objetos de valor validados */);
        $this->pedidos->salvar($pedido);
        $this->notificador->avisarGrs($pedido);

        return new PedidoEnviado($pedido->id(), $pedido->primeiroNome());
    }
}
```

E o controller correspondente faz só isto:

```php
public function store(EnviarPedidoDeOrcamentoRequest $request, EnviarPedidoDeOrcamento $casoDeUso): RedirectResponse
{
    $enviado = $casoDeUso->executar($request->paraDados());

    // A confirmação aparece no mesmo endereço, com os dados na sessão.
    return to_route('pt.orcamento')->with('pedido_enviado', [/* primeiro nome e serviço */]);
}
```

### Erros

- O domínio lança exceções próprias (`TelefoneInvalido`, `CaptchaRecusado`), que implementam `App\Domain\Compartilhado\ErroDeDominio`. A mensagem nunca leva o dado digitado, porque pode parar no log.
- O `bootstrap/app.php` converte essas exceções em resposta (erro de validação no formulário, 422) num lugar só. Controllers não fazem `try/catch` de regra de negócio.

### Testes

| Tipo | Onde | O quê |
| --- | --- | --- |
| Unidade | `tests/Unit/Domain`, `tests/Unit/Application` | regras e casos de uso, com portas falsas em memória; sem banco, sem Laravel |
| Feature | `tests/Feature` | rotas, validação, Inertia, e-mail (Mail::fake), rate limit |
| Arquitetura | `tests/Arch` | as regras desta página |
| Front | `resources/js/**/*.test.tsx` (Vitest) | componentes de UI e o formulário de orçamento |

## Frontend (React + Inertia)

```
resources/js/
├── app.tsx, ssr.tsx       # entradas do Inertia (cliente e SSR)
├── pages/                 # uma por rota: Home, Orcamento (formulário e confirmação), Servicos/Show, Projetos/Index, Projetos/Show
├── layouts/               # SiteLayout: topo, rodapé, faixa de orçamento, WhatsApp flutuante
├── sections/              # blocos de página: Hero, ServicosGrid, Sobre, ObrasEntregues, ComoTrabalhamos, CtaOrcamento
├── components/ui/         # peças sem regra de negócio: Button, Eyebrow, ServiceCard, ProjectCard, Field, Stepper, Icon
├── three/                 # cenas 3D, sempre carregadas sob demanda (fase 3)
├── i18n/                  # useT(), tipos das chaves de tradução
├── lib/                   # utilidades puras: formatar telefone, cn(), analytics
└── types/                 # tipos dos props que o Laravel envia
```

| Camada | Pode importar |
| --- | --- |
| pages | layouts, sections, ui, lib, i18n, types, rotas |
| layouts | sections, ui, lib, i18n, types, rotas |
| sections | outras sections, ui, three (só por `lazy`), lib, i18n, types, rotas |
| components/ui | ui, lib, types |
| three | three, lib, types |
| lib, i18n, types | lib e types |

- **Página só monta seções** com os props que o controller mandou. Sem `fetch` próprio, sem texto fixo.
- **Seção não sabe de rota de backend** além das geradas pelo Wayfinder.
- **UI não sabe de negócio**: um `ServiceCard` recebe título, descrição, imagem e link; não sabe que existe "quadra".
- **Estilo só por tokens.** Classes geradas em `resources/css/tokens.generated.css` a partir de `design/tokens/tokens.json` (ADR 0003). Para um valor que não existe, crie o token; não use valor arbitrário.

## Idiomas

- Português em `/`, inglês em `/en`. URLs traduzidas: `/servicos/quadras-de-futebol-sintetico` e `/en/services/synthetic-turf-football-courts`, `/orcamento` e `/en/quote`.
- Um middleware lê o prefixo e define o idioma. As rotas são declaradas uma vez e registradas para os dois idiomas.
- Textos de interface em `lang/pt_BR/*.php` e `lang/en/*.php`. O controller diz quais grupos a página usa, com `$this->pagina('Home', ['home'])`, e o React lê com `t('home.hero.titulo')`. Os grupos ficam listados em `config/grs.php`, e `sail npm run textos` gera os tipos das chaves.
- Conteúdo do painel (obras, serviços) traduzível por campo; o painel mostra as duas línguas lado a lado.
- Toda página tem `hreflang` e `canonical` no `<Head>`, gerados no SSR.
- O pedido de orçamento guarda o idioma em que foi feito.

Detalhes e o porquê: `docs/adr/0005-idiomas.md`.
