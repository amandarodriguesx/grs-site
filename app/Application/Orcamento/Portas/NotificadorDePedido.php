<?php

declare(strict_types=1);

namespace App\Application\Orcamento\Portas;

use App\Domain\Orcamento\PedidoDeOrcamento;

interface NotificadorDePedido
{
    /** O pedido já está gravado: uma falha no aviso é registrada, mas não chega ao visitante. */
    public function avisarGrs(PedidoDeOrcamento $pedido): void;
}
