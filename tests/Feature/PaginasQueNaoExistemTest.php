<?php

declare(strict_types=1);

use function Pest\Laravel\get;

test('o público não tem cadastro, login, área logada nem página interna', function (string $caminho): void {
    get($caminho)->assertNotFound();
})->with(['/register', '/login', '/dashboard', '/settings/profile', '/admin/register', '/componentes']);
