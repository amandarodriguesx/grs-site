<?php

declare(strict_types=1);

use App\Domain\Compartilhado\Idioma;

test('português fica na raiz e inglês em /en', function (): void {
    expect(Idioma::Portugues->prefixoDaUrl())->toBe('')
        ->and(Idioma::Portugues->sigla())->toBe('pt')
        ->and(Idioma::Portugues->tag())->toBe('pt-BR')
        ->and(Idioma::Ingles->prefixoDaUrl())->toBe('en')
        ->and(Idioma::Ingles->sigla())->toBe('en')
        ->and(Idioma::Ingles->tag())->toBe('en');
});
