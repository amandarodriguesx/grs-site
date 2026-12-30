<?php

declare(strict_types=1);

namespace App\Domain\Orcamento;

/** Em que ponto está o atendimento do pedido (ADR 0007). */
enum StatusDoPedido: string
{
    case Novo = 'novo';
    case EmAnalise = 'em-analise';
    case Respondido = 'respondido';
    case Fechado = 'fechado';
    case Perdido = 'perdido';
}
