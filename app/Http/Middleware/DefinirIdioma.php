<?php

declare(strict_types=1);

namespace App\Http\Middleware;

use App\Domain\Compartilhado\Idioma;
use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

/** O idioma vem do endereço, nunca do navegador (ADR 0005). */
final class DefinirIdioma
{
    /** @param Closure(Request): Response $next */
    public function handle(Request $request, Closure $next, string $idioma): Response
    {
        app()->setLocale(Idioma::from($idioma)->value);

        return $next($request);
    }
}
