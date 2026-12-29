<?php

declare(strict_types=1);

namespace App\Domain\Portfolio;

use App\Domain\Compartilhado\TextoTraduzido;
use InvalidArgumentException;

/** Uma obra entregue pela GRS. */
final readonly class Projeto
{
    /**
     * @param  TextoTraduzido|null  $nome  nulo, como a cidade e o ano, enquanto o cliente não confirma o dado
     */
    public function __construct(
        public string $codigo,
        public CategoriaDeProjeto $categoria,
        public TextoTraduzido $descricaoDaFoto,
        public ?TextoTraduzido $nome = null,
        public ?string $cidade = null,
        public ?int $ano = null,
    ) {
        if (preg_match('/^[a-z0-9]+(-[a-z0-9]+)*$/', $codigo) !== 1) {
            throw new InvalidArgumentException("O código de projeto \"{$codigo}\" só pode ter letras minúsculas, números e hífen.");
        }
    }
}
