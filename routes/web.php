<?php

declare(strict_types=1);

use App\Domain\Compartilhado\Idioma;
use App\Http\Controllers\ComponentesController;
use App\Http\Controllers\PaginaProvisoriaController;
use App\Http\Middleware\DefinirIdioma;
use Illuminate\Support\Facades\Route;

// Cada página pública é declarada uma vez e registrada nos dois idiomas: pt.* e en.* (ADR 0005).
foreach (Idioma::cases() as $idioma) {
    Route::name($idioma->sigla().'.')
        ->prefix($idioma->prefixoDaUrl())
        ->middleware(DefinirIdioma::class.':'.$idioma->value)
        ->group(function (): void {
            Route::get('/', PaginaProvisoriaController::class)->name('inicio');
        });
}

// Conferência visual dos componentes. Só existe no ambiente local.
if (app()->isLocal()) {
    Route::get('/componentes', ComponentesController::class)->name('componentes');
}
