<?php

declare(strict_types=1);

namespace App\Application\Catalogo\ListarServicos;

use App\Domain\Catalogo\Servico;
use App\Domain\Catalogo\ServicoRepositorio;
use App\Domain\Compartilhado\Idioma;

final readonly class ListarServicos
{
    public function __construct(private ServicoRepositorio $servicos) {}

    /** @return list<ServicoListado> */
    public function executar(Idioma $idioma): array
    {
        return array_map(
            fn (Servico $servico): ServicoListado => new ServicoListado(
                codigo: $servico->codigo,
                titulo: [$servico->tituloLinha1->em($idioma), $servico->tituloLinha2->em($idioma)],
                descricao: $servico->descricao->em($idioma),
                descricaoDaFoto: $servico->descricaoDaFoto->em($idioma),
                destaque: $servico->destaque,
            ),
            $this->servicos->todos(),
        );
    }
}
