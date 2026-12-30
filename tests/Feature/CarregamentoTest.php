<?php

declare(strict_types=1);

use function Pest\Laravel\get;

test('o JavaScript espera a foto principal da página', function (): void {
    get('/')
        ->assertSee('rel="modulepreload"', false)
        ->assertSee('fetchpriority="low"', false);
});
