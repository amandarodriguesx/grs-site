<?php

declare(strict_types=1);

use App\Application\Portfolio\ListarProjetosEmDestaque\ListarProjetosEmDestaque;
use App\Application\Portfolio\ListarProjetosEmDestaque\ProjetoEmDestaque;
use App\Domain\Compartilhado\Idioma;
use App\Domain\Compartilhado\TextoTraduzido;
use App\Domain\Portfolio\CategoriaDeProjeto;
use App\Domain\Portfolio\Projeto;
use App\Domain\Portfolio\ProjetoRepositorio;

test('lista as obras no idioma pedido e mantém nulo o que não foi confirmado', function (): void {
    $repositorio = new class implements ProjetoRepositorio
    {
        public function emDestaque(): array
        {
            $foto = new TextoTraduzido('Rampa à noite', 'Ramp at night');

            return [
                new Projeto('pista-1', CategoriaDeProjeto::Skate, $foto, new TextoTraduzido('Pista de teste', 'Test park'), 'Cidade de teste', 2020),
                new Projeto('pista-2', CategoriaDeProjeto::Skate, $foto),
            ];
        }
    };

    expect((new ListarProjetosEmDestaque($repositorio))->executar(Idioma::Ingles))->toEqual([
        new ProjetoEmDestaque('pista-1', 'skate', 'Test park', 'Cidade de teste', 2020, 'Ramp at night'),
        new ProjetoEmDestaque('pista-2', 'skate', null, null, null, 'Ramp at night'),
    ]);
});

test('o código do projeto só aceita letras minúsculas, números e hífen', function (string $codigo): void {
    $foto = new TextoTraduzido('Rampa', 'Ramp');

    expect(fn (): Projeto => new Projeto($codigo, CategoriaDeProjeto::Skate, $foto))->toThrow(InvalidArgumentException::class);
})->with(['', 'Pista', 'pista 1', 'pista&x=1']);
