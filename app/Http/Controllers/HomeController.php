<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Application\Catalogo\ListarServicos\ListarServicos;
use App\Application\Portfolio\ListarProjetosEmDestaque\ListarProjetosEmDestaque;
use App\Domain\Compartilhado\Idioma;
use Inertia\Response;

final class HomeController extends Controller
{
    public function __invoke(ListarServicos $listarServicos, ListarProjetosEmDestaque $listarProjetos): Response
    {
        $idioma = Idioma::from(app()->getLocale());

        return $this->pagina('Home', ['home'], [
            'servicos' => $listarServicos->executar($idioma),
            'projetos' => $listarProjetos->executar($idioma),
        ]);
    }
}
