<?php

declare(strict_types=1);

namespace App\Domain\Orcamento;

use App\Domain\Compartilhado\Email;

/** Como falar com quem pediu o orçamento. */
final readonly class Contato
{
    public function __construct(
        public Nome $nome,
        public Telefone $whatsapp,
        public ?Email $email = null,
    ) {}
}
