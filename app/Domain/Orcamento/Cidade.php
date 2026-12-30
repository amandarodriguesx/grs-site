<?php

declare(strict_types=1);

namespace App\Domain\Orcamento;

use App\Domain\Compartilhado\Texto;

/** Cidade e estado como a pessoa escreveu, num campo só: "Curitiba, PR". */
final readonly class Cidade
{
    public const int LIMITE = 100;

    public string $nome;

    public function __construct(string $digitado)
    {
        $nome = Texto::emUmaLinha($digitado);

        if ($nome === '' || mb_strlen($nome) > self::LIMITE) {
            throw new CidadeInvalida;
        }

        $this->nome = $nome;
    }
}
