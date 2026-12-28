<?php

declare(strict_types=1);

use App\Http\Controllers\ComponentesController;
use App\Http\Controllers\PaginaProvisoriaController;
use Illuminate\Support\Facades\Route;

Route::get('/', PaginaProvisoriaController::class)->name('home');

// Conferência visual dos componentes. Só existe no ambiente local.
if (app()->isLocal()) {
    Route::get('/componentes', ComponentesController::class)->name('componentes');
}
