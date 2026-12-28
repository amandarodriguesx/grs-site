<?php

declare(strict_types=1);

use Inertia\Testing\AssertableInertia;

use function Pest\Laravel\get;

test('a página recebe os contatos configurados', function (): void {
    config(['grs.contato' => ['whatsapp' => '5541999998888', 'email' => 'contato@example.test']]);

    get('/')->assertInertia(fn (AssertableInertia $pagina): AssertableInertia => $pagina
        ->where('contato', ['whatsapp' => '5541999998888', 'email' => 'contato@example.test']));
});

test('sem contatos configurados, a página recebe nulos e mostra os marcadores', function (): void {
    config(['grs.contato' => ['whatsapp' => null, 'email' => null]]);

    get('/')->assertInertia(fn (AssertableInertia $pagina): AssertableInertia => $pagina
        ->where('contato', ['whatsapp' => null, 'email' => null]));
});
