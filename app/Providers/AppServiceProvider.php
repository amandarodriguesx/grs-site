<?php

declare(strict_types=1);

namespace App\Providers;

use App\Domain\Catalogo\ServicoRepositorio;
use App\Domain\Portfolio\ProjetoRepositorio;
use App\Infrastructure\Provisorio\ListaFixaProjetoRepositorio;
use App\Infrastructure\Provisorio\ListaFixaServicoRepositorio;
use Carbon\CarbonImmutable;
use Illuminate\Support\Facades\Date;
use Illuminate\Support\Facades\DB;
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
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        $this->configureDefaults();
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
}
