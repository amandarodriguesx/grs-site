<?php

declare(strict_types=1);

namespace App\Domain\Catalogo;

use App\Domain\Compartilhado\TextoTraduzido;
use InvalidArgumentException;

/** Uma das frentes de trabalho da GRS. */
final readonly class Servico
{
    /**
     * @param  string  $codigo  o mesmo nos dois idiomas; vai no endereço do orçamento, como ?servico=quadras
     * @param  TextoTraduzido  $tituloLinha1  o título aparece em duas linhas, a segunda em destaque
     * @param  bool  $destaque  ocupa o espaço maior na home
     */
    public function __construct(
        public string $codigo,
        public TextoTraduzido $tituloLinha1,
        public TextoTraduzido $tituloLinha2,
        public TextoTraduzido $descricao,
        public TextoTraduzido $descricaoDaFoto,
        public bool $destaque = false,
    ) {
        if (preg_match('/^[a-z]+(-[a-z]+)*$/', $codigo) !== 1) {
            throw new InvalidArgumentException("O código de serviço \"{$codigo}\" só pode ter letras minúsculas e hífen.");
        }
    }
}
