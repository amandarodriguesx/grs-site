<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use Inertia\Inertia;
use Inertia\Response;

/** Página interna da fase 1, só no ambiente local. Sai na etapa 10. */
final class ComponentesController extends Controller
{
    public function __invoke(): Response
    {
        return Inertia::render('Componentes', [
            'textos' => __('componentes'),
        ]);
    }
}
