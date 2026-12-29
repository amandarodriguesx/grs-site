<?php

declare(strict_types=1);

namespace App\Application\Portfolio\ListarProjetosEmDestaque;

/** Uma obra com os textos num idioma só, pronta para a tela. Nulo é dado ainda não confirmado. */
final readonly class ProjetoEmDestaque
{
    public function __construct(
        public string $codigo,
        public string $categoria,
        public ?string $nome,
        public ?string $cidade,
        public ?int $ano,
        public string $descricaoDaFoto,
    ) {}
}
