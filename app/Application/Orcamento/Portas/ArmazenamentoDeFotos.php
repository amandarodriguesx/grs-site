<?php

declare(strict_types=1);

namespace App\Application\Orcamento\Portas;

use App\Domain\Orcamento\FotoInvalida;

interface ArmazenamentoDeFotos
{
    /**
     * Guarda as fotos fora do alcance da internet, sem metadados.
     *
     * @param  list<string>  $arquivos  caminhos temporários dos arquivos recebidos
     * @return list<string> onde cada foto ficou
     *
     * @throws FotoInvalida
     */
    public function guardar(string $pedido, array $arquivos): array;

    /** Apaga todas as fotos do pedido. */
    public function apagar(string $pedido): void;
}
