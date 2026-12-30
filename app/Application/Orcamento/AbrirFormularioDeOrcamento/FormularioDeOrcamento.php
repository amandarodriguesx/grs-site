<?php

declare(strict_types=1);

namespace App\Application\Orcamento\AbrirFormularioDeOrcamento;

/** O que a tela precisa para montar o pedido. */
final readonly class FormularioDeOrcamento
{
    /**
     * @param  list<ServicoDoFormulario>  $servicos
     * @param  list<string>  $prazos
     */
    public function __construct(
        public array $servicos,
        public ?string $servicoMarcado,
        public array $prazos,
        public int $maximoDeFotos,
    ) {}
}
