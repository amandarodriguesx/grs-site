<?php

declare(strict_types=1);

namespace App\Domain\Orcamento;

use App\Domain\Compartilhado\ErroDeDominio;
use DomainException;

final class FotoInvalida extends DomainException implements ErroDeDominio
{
    public function __construct()
    {
        parent::__construct('A foto não é JPG, PNG ou WebP, está corrompida ou tem pixels demais.');
    }
}
