<?php

declare(strict_types=1);

namespace App\Domain\Compartilhado;

use InvalidArgumentException;

/** Um texto que existe em todos os idiomas do site. */
final readonly class TextoTraduzido
{
    public function __construct(
        private string $portugues,
        private string $ingles,
    ) {
        if (trim($portugues) === '' || trim($ingles) === '') {
            throw new InvalidArgumentException('O texto precisa existir em português e em inglês.');
        }
    }

    public function em(Idioma $idioma): string
    {
        return match ($idioma) {
            Idioma::Portugues => $this->portugues,
            Idioma::Ingles => $this->ingles,
        };
    }
}
