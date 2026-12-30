<?php

declare(strict_types=1);

use App\Domain\Catalogo\Servico;
use App\Domain\Compartilhado\Email;
use App\Domain\Compartilhado\ErroDeDominio;
use App\Domain\Compartilhado\Idioma;
use App\Domain\Compartilhado\TextoTraduzido;
use App\Domain\Orcamento\Cidade;
use App\Domain\Orcamento\ConsentimentoAusente;
use App\Domain\Orcamento\Contato;
use App\Domain\Orcamento\DetalhesDaObra;
use App\Domain\Orcamento\MuitasFotos;
use App\Domain\Orcamento\Nome;
use App\Domain\Orcamento\PedidoDeOrcamento;
use App\Domain\Orcamento\PrazoDesejado;
use App\Domain\Orcamento\StatusDoPedido;
use App\Domain\Orcamento\Telefone;
use App\Domain\Orcamento\TelefoneInvalido;
use App\Domain\Orcamento\TextoLongoDemais;

function pedidoDeTeste(bool $autorizou = true): PedidoDeOrcamento
{
    $texto = new TextoTraduzido('Quadras', 'Courts');

    return PedidoDeOrcamento::novo(
        id: 'pedido-1',
        servico: new Servico('quadras', $texto, $texto, $texto, $texto),
        detalhes: new DetalhesDaObra(new Cidade('Curitiba, PR'), PrazoDesejado::SemData, 'Quadra de 20 x 40 m'),
        contato: new Contato(new Nome('Pessoa de Teste'), new Telefone('41900000000'), new Email('voce@example.com')),
        idioma: Idioma::Ingles,
        autorizouUsoDosDados: $autorizou,
        agora: new DateTimeImmutable('2026-12-30 10:00:00'),
    );
}

test('o pedido nasce como novo, com o serviço, o idioma e a data em que chegou', function (): void {
    $pedido = pedidoDeTeste();

    expect($pedido->id)->toBe('pedido-1')
        ->and($pedido->servico)->toBe('quadras')
        ->and($pedido->status)->toBe(StatusDoPedido::Novo)
        ->and($pedido->idioma)->toBe(Idioma::Ingles)
        ->and($pedido->contato->nome->primeiro())->toBe('Pessoa')
        ->and($pedido->recebidoEm)->toEqual(new DateTimeImmutable('2026-12-30 10:00:00'));
});

test('sem a autorização do visitante não existe pedido', function (): void {
    expect(fn (): PedidoDeOrcamento => pedidoDeTeste(autorizou: false))->toThrow(ConsentimentoAusente::class);
});

test('nenhum detalhe da obra é obrigatório, e campo em branco vira nulo', function (): void {
    $detalhes = new DetalhesDaObra(medidas: '  ', descricao: "\n");

    expect($detalhes->cidade)->toBeNull()
        ->and($detalhes->prazo)->toBeNull()
        ->and($detalhes->medidas)->toBeNull()
        ->and($detalhes->descricao)->toBeNull();
});

test('a descrição mantém as linhas; as medidas ficam numa só', function (): void {
    $detalhes = new DetalhesDaObra(medidas: "20 x\n40 m", descricao: "Quadra\ncom cobertura ");

    expect($detalhes->medidas)->toBe('20 x 40 m')
        ->and($detalhes->descricao)->toBe("Quadra\ncom cobertura");
});

test('recusa medidas e descrição longas demais', function (string $medidas, string $descricao): void {
    expect(fn (): DetalhesDaObra => new DetalhesDaObra(medidas: $medidas, descricao: $descricao))
        ->toThrow(TextoLongoDemais::class);
})->with([
    'medidas' => [str_repeat('a', 101), ''],
    'descrição' => ['', str_repeat('a', 2001)],
]);

test('o erro é do domínio e não repete o dado digitado, que poderia parar no log', function (): void {
    expect(fn (): Telefone => new Telefone('numero-secreto'))->toThrow(function (TelefoneInvalido $erro): void {
        expect($erro)->toBeInstanceOf(ErroDeDominio::class)
            ->and($erro->getMessage())->not->toContain('numero-secreto');
    });
});

test('o pedido aceita até cinco fotos', function (): void {
    $cinco = array_fill(0, PedidoDeOrcamento::MAXIMO_DE_FOTOS, 'foto.jpg');

    expect(pedidoDeTeste()->comFotos($cinco)->fotos)->toBe($cinco)
        ->and(fn (): PedidoDeOrcamento => pedidoDeTeste()->comFotos([...$cinco, 'foto.jpg']))->toThrow(MuitasFotos::class);
});
