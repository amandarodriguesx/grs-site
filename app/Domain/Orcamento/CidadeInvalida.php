<?php

declare(strict_types=1);

namespace App\Domain\Orcamento;

use App\Domain\Compartilhado\ErroDeDominio;
use DomainException;

final class CidadeInvalida extends DomainException implements ErroDeDominio
{
    public function __construct()
    {
        parent::__construct('A cidade está vazia ou é longa demais.');
    }
}
