<?php

declare(strict_types=1);

namespace App\Domain\Compartilhado;

/** Os idiomas do site. Português fica na raiz e inglês em /en (ADR 0005). */
enum Idioma: string
{
    case Portugues = 'pt_BR';
    case Ingles = 'en';

    /** Começo do nome das rotas: pt.inicio, en.inicio. */
    public function sigla(): string
    {
        return match ($this) {
            self::Portugues => 'pt',
            self::Ingles => 'en',
        };
    }

    public function prefixoDaUrl(): string
    {
        return match ($this) {
            self::Portugues => '',
            self::Ingles => 'en',
        };
    }

    /** Como o HTML e o hreflang escrevem o idioma. */
    public function tag(): string
    {
        return match ($this) {
            self::Portugues => 'pt-BR',
            self::Ingles => 'en',
        };
    }
}
