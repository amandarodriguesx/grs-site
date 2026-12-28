<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use Inertia\Inertia;
use Inertia\Response;

abstract class Controller
{
    /**
     * Abre uma página do site com os textos do layout e os que ela usa, no idioma da rota.
     *
     * @param  list<string>  $gruposDeTexto  arquivos de lang/, listados em config/grs.php
     * @param  array<string, mixed>  $props
     */
    protected function pagina(string $componente, array $gruposDeTexto, array $props = []): Response
    {
        $textos = [];

        foreach (['layout', ...$gruposDeTexto] as $grupo) {
            $textos[$grupo] = __($grupo);
        }

        return Inertia::render($componente, [...$props, 'textos' => $textos]);
    }
}
