<?php

declare(strict_types=1);

namespace App\Domain\Catalogo;

interface ServicoRepositorio
{
    /** @return list<Servico> na ordem em que aparecem no site */
    public function todos(): array;

    public function porCodigo(string $codigo): ?Servico;
}
