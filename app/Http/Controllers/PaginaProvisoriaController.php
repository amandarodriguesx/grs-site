<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Inertia\Response;

/** Guarda o lugar das páginas que ainda não existem, para o menu e a troca de idioma já funcionarem. */
final class PaginaProvisoriaController extends Controller
{
    public function __invoke(Request $request): Response
    {
        return $this->pagina('Provisoria', [], [
            'pagina' => Str::after((string) $request->route()?->getName(), '.'),
        ]);
    }
}
