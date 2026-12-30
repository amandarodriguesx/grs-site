<?php

declare(strict_types=1);

namespace App\Domain\Orcamento;

use App\Domain\Compartilhado\ErroDeDominio;
use DomainException;

final class EspecificacaoInvalida extends DomainException implements ErroDeDominio
{
    public function __construct(public readonly string $pergunta)
    {
        parent::__construct("A resposta de {$pergunta} não serve.");
    }
}
