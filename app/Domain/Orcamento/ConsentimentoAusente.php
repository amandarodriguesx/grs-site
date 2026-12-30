<?php

declare(strict_types=1);

namespace App\Domain\Orcamento;

use App\Domain\Compartilhado\ErroDeDominio;
use DomainException;

final class ConsentimentoAusente extends DomainException implements ErroDeDominio
{
    public function __construct()
    {
        parent::__construct('O pedido só pode ser guardado com a autorização do visitante (LGPD).');
    }
}
