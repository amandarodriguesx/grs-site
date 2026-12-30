<?php

declare(strict_types=1);

use App\Application\Orcamento\AbrirFormularioDeOrcamento\AbrirFormularioDeOrcamento;
use App\Domain\Catalogo\Servico;
use App\Domain\Catalogo\ServicoRepositorio;
use App\Domain\Compartilhado\Idioma;
use App\Domain\Compartilhado\TextoTraduzido;
use App\Domain\Orcamento\PedidoDeOrcamento;
use App\Domain\Orcamento\PerguntasDoServico;

function abrirFormulario(): AbrirFormularioDeOrcamento
{
    return new AbrirFormularioDeOrcamento(new class implements ServicoRepositorio
    {
        public function todos(): array
        {
            return [new Servico(
                codigo: 'skate',
                tituloLinha1: new TextoTraduzido('Pistas de', 'Skate'),
                tituloLinha2: new TextoTraduzido('skate', 'parks'),
                descricao: new TextoTraduzido('Estrutura metálica.', 'Steel structure.'),
                descricaoDaFoto: new TextoTraduzido('Rampa à noite', 'Ramp at night'),
                destaque: false,
            )];
        }

        public function porCodigo(string $codigo): ?Servico
        {
            return $codigo === 'skate' ? $this->todos()[0] : null;
        }
    });
}

test('traz cada serviço no idioma pedido, com as perguntas dele', function (): void {
    $formulario = abrirFormulario()->executar(Idioma::Ingles);

    expect($formulario->servicos)->toHaveCount(1);
    expect($formulario->servicos[0]->titulo)->toBe('Skate parks');
    expect($formulario->servicos[0]->descricao)->toBe('Steel structure.');
    expect(array_column($formulario->servicos[0]->perguntas, 'codigo'))
        ->toBe(array_column(PerguntasDoServico::de('skate'), 'codigo'));
    expect($formulario->maximoDeFotos)->toBe(PedidoDeOrcamento::MAXIMO_DE_FOTOS);
});

test('já marca o serviço do endereço e ignora um que não existe', function (): void {
    expect(abrirFormulario()->executar(Idioma::Portugues, 'skate')->servicoMarcado)->toBe('skate');
    expect(abrirFormulario()->executar(Idioma::Portugues, 'piscina')->servicoMarcado)->toBeNull();
    expect(abrirFormulario()->executar(Idioma::Portugues)->servicoMarcado)->toBeNull();
});
