<?php

declare(strict_types=1);

namespace App\Application\Orcamento\EnviarPedidoDeOrcamento;

final readonly class PedidoEnviado
{
    public function __construct(
        public string $id,
        public string $primeiroNome,
        public string $servico,
    ) {}
}
