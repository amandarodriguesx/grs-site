<?php

declare(strict_types=1);

use App\Domain\Compartilhado\Idioma;
use App\Domain\Compartilhado\TextoTraduzido;

test('devolve o texto do idioma pedido', function (): void {
    $texto = new TextoTraduzido('Pistas de skate', 'Skate parks');

    expect($texto->em(Idioma::Portugues))->toBe('Pistas de skate')
        ->and($texto->em(Idioma::Ingles))->toBe('Skate parks');
});

test('não aceita texto sem tradução', function (): void {
    expect(fn (): TextoTraduzido => new TextoTraduzido('Pistas de skate', ' '))
        ->toThrow(InvalidArgumentException::class);
});
