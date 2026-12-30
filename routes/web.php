<?php

declare(strict_types=1);

use App\Domain\Compartilhado\Idioma;
use App\Http\Controllers\ComponentesController;
use App\Http\Controllers\EnviarPedidoDeOrcamentoController;
use App\Http\Controllers\HomeController;
use App\Http\Controllers\OrcamentoController;
use App\Http\Controllers\PaginaProvisoriaController;
use App\Http\Middleware\DefinirIdioma;
use Illuminate\Support\Facades\Route;

// Cada página pública é declarada uma vez e registrada nos dois idiomas: pt.* e en.* (ADR 0005).
foreach (Idioma::cases() as $idioma) {
    $endereco = fn (string $portugues, string $ingles): string => match ($idioma) {
        Idioma::Portugues => $portugues,
        Idioma::Ingles => $ingles,
    };

    Route::name($idioma->sigla().'.')
        ->prefix($idioma->prefixoDaUrl())
        ->middleware(DefinirIdioma::class.':'.$idioma->value)
        ->group(function () use ($endereco): void {
            Route::get('/', HomeController::class)->name('inicio');

            Route::get($endereco('orcamento', 'quote'), OrcamentoController::class)->name('orcamento');
            Route::post($endereco('orcamento', 'quote'), EnviarPedidoDeOrcamentoController::class)
                ->middleware('throttle:orcamento')
                ->name('orcamento.enviar');

            // Provisória até a etapa 9 da fase 1.
            Route::get($endereco('privacidade', 'privacy'), PaginaProvisoriaController::class)->name('privacidade');
        });
}

// Conferência visual dos componentes. Só existe no ambiente local.
if (app()->isLocal()) {
    Route::get('/componentes', ComponentesController::class)->name('componentes');
}
