<?php

declare(strict_types=1);

use App\Application\Orcamento\EnviarPedidoDeOrcamento\DadosDoPedido;
use App\Application\Orcamento\EnviarPedidoDeOrcamento\EnviarPedidoDeOrcamento;
use App\Application\Orcamento\EnviarPedidoDeOrcamento\PedidoEnviado;
use App\Application\Orcamento\Portas\ArmazenamentoDeFotos;
use App\Application\Orcamento\Portas\CaptchaRecusado;
use App\Application\Orcamento\Portas\NotificadorDePedido;
use App\Application\Orcamento\Portas\VerificadorDeCaptcha;
use App\Domain\Catalogo\Servico;
use App\Domain\Catalogo\ServicoRepositorio;
use App\Domain\Compartilhado\Idioma;
use App\Domain\Compartilhado\TextoTraduzido;
use App\Domain\Orcamento\ConsentimentoAusente;
use App\Domain\Orcamento\PedidoDeOrcamento;
use App\Domain\Orcamento\PedidoDeOrcamentoRepositorio;
use App\Domain\Orcamento\ServicoDesconhecido;
use App\Domain\Orcamento\TelefoneInvalido;

/** Faz o papel de tudo que o caso de uso precisa de fora e anota o que aconteceu, na ordem. */
final class MundoDeMentira implements ArmazenamentoDeFotos, NotificadorDePedido, PedidoDeOrcamentoRepositorio, ServicoRepositorio, VerificadorDeCaptcha
{
    /** @var list<string> */
    public array $passos = [];

    public ?PedidoDeOrcamento $gravado = null;

    public bool $bancoFora = false;

    public function verificar(?string $token, ?string $ip): void
    {
        $this->passos[] = 'captcha';

        if ($token !== 'token-bom') {
            throw new CaptchaRecusado;
        }
    }

    public function todos(): array
    {
        $texto = new TextoTraduzido('Quadras', 'Courts');

        return [new Servico('quadras', $texto, $texto, $texto, $texto)];
    }

    public function porCodigo(string $codigo): ?Servico
    {
        return array_find($this->todos(), fn (Servico $servico): bool => $servico->codigo === $codigo);
    }

    public function guardar(string $pedido, array $arquivos): array
    {
        $this->passos[] = 'fotos';

        return array_map(fn (string $arquivo): string => "{$pedido}/{$arquivo}", $arquivos);
    }

    public function apagar(string $pedido): void
    {
        $this->passos[] = "apagou {$pedido}";
    }

    public function proximoId(): string
    {
        return 'pedido-1';
    }

    public function salvar(PedidoDeOrcamento $pedido): void
    {
        if ($this->bancoFora) {
            throw new RuntimeException('banco fora');
        }

        $this->passos[] = 'banco';
        $this->gravado = $pedido;
    }

    public function avisarGrs(PedidoDeOrcamento $pedido): void
    {
        $this->passos[] = 'aviso';
    }
}

/** @param list<string> $fotos */
function enviarComo(
    MundoDeMentira $mundo,
    string $servico = 'quadras',
    string $whatsapp = '41900000000',
    bool $autorizou = true,
    string $token = 'token-bom',
    array $fotos = ['a.jpg'],
): PedidoEnviado {
    return (new EnviarPedidoDeOrcamento($mundo, $mundo, $mundo, $mundo, $mundo))->executar(new DadosDoPedido(
        servico: $servico,
        nome: 'Pessoa de Teste',
        whatsapp: $whatsapp,
        autorizouUsoDosDados: $autorizou,
        idioma: Idioma::Ingles,
        recebidoEm: new DateTimeImmutable('2026-12-30 10:00:00'),
        fotos: $fotos,
        tokenDoCaptcha: $token,
    ));
}

test('confere o captcha, guarda as fotos, grava o pedido e só então avisa a GRS', function (): void {
    $mundo = new MundoDeMentira;

    expect(enviarComo($mundo))->toEqual(new PedidoEnviado('pedido-1', 'Pessoa', 'quadras'))
        ->and($mundo->passos)->toBe(['captcha', 'fotos', 'banco', 'aviso'])
        ->and($mundo->gravado?->fotos)->toBe(['pedido-1/a.jpg'])
        ->and($mundo->gravado?->idioma)->toBe(Idioma::Ingles)
        ->and($mundo->gravado?->detalhes->cidade)->toBeNull()
        ->and($mundo->gravado?->contato->email)->toBeNull();
});

test('com captcha recusado, nada é gravado', function (): void {
    $mundo = new MundoDeMentira;

    expect(fn (): PedidoEnviado => enviarComo($mundo, token: 'ruim'))->toThrow(CaptchaRecusado::class)
        ->and($mundo->passos)->toBe(['captcha']);
});

test('com dado inválido, nenhuma foto é guardada', function (Closure $enviar, string $erro): void {
    $mundo = new MundoDeMentira;

    expect(fn (): mixed => $enviar($mundo))->toThrow($erro)
        ->and($mundo->passos)->toBe(['captcha']);
})->with([
    'serviço que não existe' => [fn (MundoDeMentira $mundo): PedidoEnviado => enviarComo($mundo, servico: 'piscina'), ServicoDesconhecido::class],
    'telefone sem DDD' => [fn (MundoDeMentira $mundo): PedidoEnviado => enviarComo($mundo, whatsapp: '900000000'), TelefoneInvalido::class],
    'sem autorização' => [fn (MundoDeMentira $mundo): PedidoEnviado => enviarComo($mundo, autorizou: false), ConsentimentoAusente::class],
]);

test('se o banco falha, as fotos são apagadas e a GRS não é avisada', function (): void {
    $mundo = new MundoDeMentira;
    $mundo->bancoFora = true;

    expect(fn (): PedidoEnviado => enviarComo($mundo))->toThrow(RuntimeException::class)
        ->and($mundo->passos)->toBe(['captcha', 'fotos', 'apagou pedido-1']);
});
