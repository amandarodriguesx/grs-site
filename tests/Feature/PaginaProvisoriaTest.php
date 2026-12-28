<?php

declare(strict_types=1);

use Inertia\Testing\AssertableInertia;

use function Pest\Laravel\get;

test('a página inicial responde com os textos do idioma do endereço', function (string $caminho, string $titulo, string $botao): void {
    get($caminho)
        ->assertOk()
        ->assertInertia(fn (AssertableInertia $pagina): AssertableInertia => $pagina
            ->component('Provisoria')
            ->where('textos.provisoria.titulo_linha_1', $titulo)
            ->where('textos.provisoria.botao', $botao));
})->with([
    'português' => ['/', 'Soluções completas', 'Solicitar orçamento'],
    'inglês' => ['/en', 'Complete solutions', 'Request a quote'],
]);

test('o público não tem cadastro, login, área logada nem página interna', function (string $caminho): void {
    get($caminho)->assertNotFound();
})->with(['/register', '/login', '/dashboard', '/settings/profile', '/admin/register', '/componentes']);
