<?php

declare(strict_types=1);

namespace App\Providers;

use App\Application\Orcamento\Portas\ArmazenamentoDeFotos;
use App\Application\Orcamento\Portas\NotificadorDePedido;
use App\Application\Orcamento\Portas\VerificadorDeCaptcha;
use App\Domain\Catalogo\ServicoRepositorio;
use App\Domain\Orcamento\PedidoDeOrcamentoRepositorio;
use App\Domain\Portfolio\ProjetoRepositorio;
use App\Http\LimiteDeEnvios;
use App\Infrastructure\Armazenamento\DiscoPrivadoArmazenamentoDeFotos;
use App\Infrastructure\Captcha\TurnstileVerificadorDeCaptcha;
use App\Infrastructure\Notificacao\EmailNotificadorDePedido;
use App\Infrastructure\Persistencia\Eloquent\EloquentPedidoDeOrcamentoRepositorio;
use App\Infrastructure\Provisorio\ListaFixaProjetoRepositorio;
use App\Infrastructure\Provisorio\ListaFixaServicoRepositorio;
use Carbon\CarbonImmutable;
use Illuminate\Mail\Markdown;
use Illuminate\Support\Facades\Date;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\Facades\Vite;
use Illuminate\Support\ServiceProvider;
use Illuminate\Validation\Rules\Password;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        // Provisórios até o painel cadastrar serviços e obras, na fase 2 (ADR 0011).
        $this->app->bind(ServicoRepositorio::class, ListaFixaServicoRepositorio::class);
        $this->app->bind(ProjetoRepositorio::class, ListaFixaProjetoRepositorio::class);

        $this->app->bind(PedidoDeOrcamentoRepositorio::class, EloquentPedidoDeOrcamentoRepositorio::class);
        $this->app->bind(ArmazenamentoDeFotos::class, DiscoPrivadoArmazenamentoDeFotos::class);
        $this->app->bind(VerificadorDeCaptcha::class, fn (): TurnstileVerificadorDeCaptcha => new TurnstileVerificadorDeCaptcha(
            chaveSecreta: $this->configuracao('grs.captcha.chave_secreta'),
            dispensarSemChave: app()->isLocal() || app()->runningUnitTests(),
        ));
        $this->app->bind(NotificadorDePedido::class, fn (): EmailNotificadorDePedido => new EmailNotificadorDePedido(
            destinatario: $this->configuracao('grs.pedidos.email'),
        ));
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        $this->configureDefaults();

        // A página já chega escrita do servidor, então o JavaScript espera a foto principal.
        Vite::usePreloadTagAttributes(fn (string $origem, string $endereco): array => str_ends_with($endereco, '.js') ? ['fetchpriority' => 'low'] : []);

        RateLimiter::for('orcamento', (new LimiteDeEnvios)->limites(...));

        // O que o visitante escreve no pedido não vira link nem formatação no e-mail da GRS.
        Markdown::withSecuredEncoding();
    }

    /**
     * Configure default behaviors for production-ready applications.
     */
    protected function configureDefaults(): void
    {
        Date::use(CarbonImmutable::class);

        DB::prohibitDestructiveCommands(
            app()->isProduction(),
        );

        Password::defaults(fn (): Password => app()->isProduction()
            ? Password::min(12)
                ->mixedCase()
                ->letters()
                ->numbers()
                ->symbols()
                ->uncompromised()
            : Password::min(12),
        );
    }

    /** Um valor que pode ainda não ter sido preenchido no .env. */
    private function configuracao(string $chave): ?string
    {
        $valor = config($chave);

        return is_string($valor) && $valor !== '' ? $valor : null;
    }
}
