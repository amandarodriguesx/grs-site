<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use Inertia\Inertia;
use Inertia\Response;

/** Prova tokens, fontes e SSR. A home da fase 1 toma o lugar desta página. */
final class PaginaProvisoriaController extends Controller
{
    public function __invoke(): Response
    {
        return Inertia::render('Provisoria', [
            'textos' => __('provisoria'),
        ]);
    }
}
