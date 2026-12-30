<?php

declare(strict_types=1);

namespace App\Domain\Orcamento;

interface PedidoDeOrcamentoRepositorio
{
    /** Um identificador novo, impossível de adivinhar. */
    public function proximoId(): string;

    public function salvar(PedidoDeOrcamento $pedido): void;
}
