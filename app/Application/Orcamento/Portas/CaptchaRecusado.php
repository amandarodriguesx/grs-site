<?php

declare(strict_types=1);

namespace App\Application\Orcamento\Portas;

use App\Domain\Compartilhado\ErroDeDominio;
use DomainException;

final class CaptchaRecusado extends DomainException implements ErroDeDominio
{
    public function __construct()
    {
        parent::__construct('Não foi possível confirmar que o pedido veio de uma pessoa.');
    }
}
