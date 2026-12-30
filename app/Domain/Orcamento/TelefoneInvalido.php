<?php

declare(strict_types=1);

namespace App\Domain\Orcamento;

use App\Domain\Compartilhado\ErroDeDominio;
use DomainException;

final class TelefoneInvalido extends DomainException implements ErroDeDominio
{
    public function __construct()
    {
        parent::__construct('O telefone não tem DDD ou não é um número válido.');
    }
}
