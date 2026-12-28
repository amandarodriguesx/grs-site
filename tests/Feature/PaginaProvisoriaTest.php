<?php

declare(strict_types=1);

use Inertia\Testing\AssertableInertia;

use function Pest\Laravel\get;

test('cada página responde no idioma do endereço, com os textos do layout', function (string $caminho, string $nome, string $botao): void {
    get($caminho)
        ->assertOk()
        ->assertInertia(fn (AssertableInertia $pagina): AssertableInertia => $pagina
            ->component('Provisoria')
            ->where('pagina', $nome)
            ->where('textos.layout.cta.orcamento', $botao));
})->with([
    ['/', 'inicio', 'Solicitar orçamento'],
    ['/en', 'inicio', 'Request a quote'],
    ['/orcamento', 'orcamento', 'Solicitar orçamento'],
    ['/en/quote', 'orcamento', 'Request a quote'],
    ['/privacidade', 'privacidade', 'Solicitar orçamento'],
    ['/en/privacy', 'privacidade', 'Request a quote'],
]);

test('o público não tem cadastro, login, área logada nem página interna', function (string $caminho): void {
    get($caminho)->assertNotFound();
})->with(['/register', '/login', '/dashboard', '/settings/profile', '/admin/register', '/componentes']);
