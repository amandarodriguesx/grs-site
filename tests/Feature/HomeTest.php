<?php

declare(strict_types=1);

use Inertia\Testing\AssertableInertia;

use function Pest\Laravel\get;

test('a home mostra os cinco serviços, no idioma do endereço', function (string $caminho, string $hero, string $servico): void {
    get($caminho)
        ->assertOk()
        ->assertInertia(fn (AssertableInertia $pagina): AssertableInertia => $pagina
            ->component('Home')
            ->where('textos.home.hero.titulo_linha_1', $hero)
            ->has('servicos', 5)
            ->where('servicos.0.codigo', 'quadras')
            ->where('servicos.0.destaque', true)
            ->where('servicos.1.titulo', [$servico, $servico === 'Skate' ? 'parks' : 'skate'])
            ->where('servicos.4.codigo', 'laser'));
})->with([
    'português' => ['/', 'Soluções completas', 'Pistas de'],
    'inglês' => ['/en', 'Complete solutions', 'Skate'],
]);
