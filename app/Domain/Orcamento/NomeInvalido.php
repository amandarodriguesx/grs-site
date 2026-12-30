<?php

declare(strict_types=1);

namespace App\Domain\Orcamento;

use App\Domain\Compartilhado\ErroDeDominio;
use DomainException;

final class NomeInvalido extends DomainException implements ErroDeDominio
{
    public function __construct()
    {
        parent::__construct('O nome está vazio ou é longo demais.');
    }
}
