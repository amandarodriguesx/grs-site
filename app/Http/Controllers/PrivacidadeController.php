<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use Inertia\Response;

final class PrivacidadeController extends Controller
{
    public function __invoke(): Response
    {
        return $this->pagina('Privacidade', ['privacidade']);
    }
}
