<?php

declare(strict_types=1);

namespace App\Domain\Orcamento;

enum TipoDePergunta: string
{
    case Texto = 'texto';
    case Numero = 'numero';
    /** Uma das opções. */
    case Escolha = 'escolha';
    /** Quantas opções a pessoa quiser. */
    case Varias = 'varias';
}
