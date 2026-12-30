<?php

declare(strict_types=1);

use App\Application\Catalogo\ListarServicos\ListarServicos;
use App\Application\Catalogo\ListarServicos\ServicoListado;
use App\Domain\Catalogo\Servico;
use App\Domain\Catalogo\ServicoRepositorio;
use App\Domain\Compartilhado\Idioma;
use App\Domain\Compartilhado\TextoTraduzido;

function servicoDeTeste(string $codigo): Servico
{
    return new Servico(
        codigo: $codigo,
        tituloLinha1: new TextoTraduzido('Pistas de', 'Skate'),
        tituloLinha2: new TextoTraduzido('skate', 'parks'),
        descricao: new TextoTraduzido('Estrutura metálica.', 'Steel structure.'),
        descricaoDaFoto: new TextoTraduzido('Rampa à noite', 'Ramp at night'),
        destaque: true,
    );
}

test('lista os serviços com os textos do idioma pedido', function (): void {
    $repositorio = new class implements ServicoRepositorio
    {
        public function todos(): array
        {
            return [servicoDeTeste('skate')];
        }

        public function porCodigo(string $codigo): ?Servico
        {
            return null;
        }
    };

    expect((new ListarServicos($repositorio))->executar(Idioma::Ingles))->toEqual([
        new ServicoListado('skate', ['Skate', 'parks'], 'Steel structure.', 'Ramp at night', true),
    ]);
});

test('o código do serviço vai no endereço, então só aceita letras minúsculas e hífen', function (string $codigo): void {
    expect(fn (): Servico => servicoDeTeste($codigo))->toThrow(InvalidArgumentException::class);
})->with(['', 'Quadras', 'corte a laser', 'laser&x=1']);
