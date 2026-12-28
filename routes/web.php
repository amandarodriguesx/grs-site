<?php

declare(strict_types=1);

use App\Http\Controllers\PaginaProvisoriaController;
use Illuminate\Support\Facades\Route;

Route::get('/', PaginaProvisoriaController::class)->name('home');
