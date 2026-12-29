<?php

declare(strict_types=1);

namespace App\Infrastructure\Provisorio;

use App\Domain\Compartilhado\TextoTraduzido;
use App\Domain\Portfolio\CategoriaDeProjeto;
use App\Domain\Portfolio\Projeto;
use App\Domain\Portfolio\ProjetoRepositorio;

/** As três obras do mockup, sem nome, cidade nem ano, até o painel cadastrar as reais na fase 2 (ADR 0011). */
final class ListaFixaProjetoRepositorio implements ProjetoRepositorio
{
    public function emDestaque(): array
    {
        return [
            new Projeto(
                codigo: 'exemplo-quadra',
                categoria: CategoriaDeProjeto::Quadras,
                descricaoDaFoto: new TextoTraduzido(
                    'Vista aérea de quadra de futebol society coberta em condomínio, iluminada à noite',
                    'Aerial view of a covered football court in a residential complex, lit at night',
                ),
            ),
            new Projeto(
                codigo: 'exemplo-skate',
                categoria: CategoriaDeProjeto::Skate,
                descricaoDaFoto: new TextoTraduzido(
                    'Pista de skate pública com rampas de estrutura metálica e luz laranja nas bordas',
                    'Public skate park with steel-framed ramps and orange light along the edges',
                ),
            ),
            new Projeto(
                codigo: 'exemplo-estrutura',
                categoria: CategoriaDeProjeto::Estruturas,
                descricaoDaFoto: new TextoTraduzido(
                    'Interior de galpão em estrutura metálica com mezanino e escada',
                    'Interior of a steel frame warehouse with a mezzanine and stairs',
                ),
            ),
        ];
    }
}
