<?php

declare(strict_types=1);

namespace App\Domain\Orcamento;

use App\Domain\Compartilhado\Texto;

final readonly class Nome
{
    public const int LIMITE = 100;

    public string $completo;

    public function __construct(string $digitado)
    {
        $nome = Texto::emUmaLinha($digitado);

        if ($nome === '' || mb_strlen($nome) > self::LIMITE) {
            throw new NomeInvalido;
        }

        $this->completo = $nome;
    }

    public function primeiro(): string
    {
        return explode(' ', $this->completo)[0];
    }
}
