<?php

declare(strict_types=1);

namespace App\Domain\Compartilhado;

use DomainException;

final class EmailInvalido extends DomainException implements ErroDeDominio
{
    public function __construct()
    {
        parent::__construct('O e-mail não é válido.');
    }
}
