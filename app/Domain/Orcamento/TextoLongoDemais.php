<?php

declare(strict_types=1);

namespace App\Domain\Orcamento;

use App\Domain\Compartilhado\ErroDeDominio;
use DomainException;

final class TextoLongoDemais extends DomainException implements ErroDeDominio
{
    public function __construct(public readonly string $campo, public readonly int $limite)
    {
        parent::__construct("O campo {$campo} passa de {$limite} caracteres.");
    }
}
