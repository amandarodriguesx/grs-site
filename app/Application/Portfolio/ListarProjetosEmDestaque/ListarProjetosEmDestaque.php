<?php

declare(strict_types=1);

namespace App\Application\Portfolio\ListarProjetosEmDestaque;

use App\Domain\Compartilhado\Idioma;
use App\Domain\Portfolio\Projeto;
use App\Domain\Portfolio\ProjetoRepositorio;

final readonly class ListarProjetosEmDestaque
{
    public function __construct(private ProjetoRepositorio $projetos) {}

    /** @return list<ProjetoEmDestaque> */
    public function executar(Idioma $idioma): array
    {
        return array_map(
            fn (Projeto $projeto): ProjetoEmDestaque => new ProjetoEmDestaque(
                codigo: $projeto->codigo,
                categoria: $projeto->categoria->value,
                nome: $projeto->nome?->em($idioma),
                cidade: $projeto->cidade,
                ano: $projeto->ano,
                descricaoDaFoto: $projeto->descricaoDaFoto->em($idioma),
            ),
            $this->projetos->emDestaque(),
        );
    }
}
