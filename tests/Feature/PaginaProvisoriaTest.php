<?php

declare(strict_types=1);

use Inertia\Testing\AssertableInertia;

use function Pest\Laravel\get;

test('a página inicial responde com os textos em português', function (): void {
    get('/')
        ->assertOk()
        ->assertInertia(fn (AssertableInertia $pagina): AssertableInertia => $pagina
            ->component('Provisoria')
            ->where('textos.titulo_linha_1', 'Soluções completas')
            ->where('textos.titulo_linha_2', 'para grandes projetos')
            ->where('textos.botao', 'Solicitar orçamento'));
});

test('o público não tem cadastro, login, área logada nem página interna', function (string $caminho): void {
    get($caminho)->assertNotFound();
})->with(['/register', '/login', '/dashboard', '/settings/profile', '/admin/register', '/componentes']);
