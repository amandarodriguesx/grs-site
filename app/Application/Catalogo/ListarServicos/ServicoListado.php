<?php

declare(strict_types=1);

namespace App\Application\Catalogo\ListarServicos;

/** Um serviço com os textos num idioma só, pronto para a tela. */
final readonly class ServicoListado
{
    /** @param array{string, string} $titulo */
    public function __construct(
        public string $codigo,
        public array $titulo,
        public string $descricao,
        public string $descricaoDaFoto,
        public bool $destaque,
    ) {}
}
