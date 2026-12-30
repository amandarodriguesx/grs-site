<?php

declare(strict_types=1);

namespace App\Application\Orcamento\AbrirFormularioDeOrcamento;

final readonly class ServicoDoFormulario
{
    /** @param list<PerguntaDoFormulario> $perguntas */
    public function __construct(
        public string $codigo,
        public string $titulo,
        public string $descricao,
        public array $perguntas,
    ) {}
}
