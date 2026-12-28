<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Application\Catalogo\ListarServicos\ListarServicos;
use App\Domain\Compartilhado\Idioma;
use Inertia\Response;

final class HomeController extends Controller
{
    public function __invoke(ListarServicos $listarServicos): Response
    {
        return $this->pagina('Home', ['home'], [
            'servicos' => $listarServicos->executar(Idioma::from(app()->getLocale())),
        ]);
    }
}
