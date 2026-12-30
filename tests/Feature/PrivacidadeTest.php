<?php

declare(strict_types=1);

use Inertia\Testing\AssertableInertia;

use function Pest\Laravel\get;

test('a política de privacidade abre nos dois idiomas, marcada como provisória', function (string $caminho, string $titulo, string $aviso): void {
    get($caminho)
        ->assertOk()
        ->assertInertia(fn (AssertableInertia $pagina): AssertableInertia => $pagina
            ->component('Privacidade')
            ->where('textos.privacidade.titulo', $titulo)
            ->where('textos.privacidade.aviso', $aviso)
            ->has('textos.layout'));
})->with([
    'português' => ['/privacidade', 'Política de privacidade', 'Texto provisório, em revisão. Os trechos entre colchetes ainda serão preenchidos.'],
    'inglês' => ['/en/privacy', 'Privacy policy', 'Draft text, under review. The parts in brackets are still to be filled in.'],
]);
