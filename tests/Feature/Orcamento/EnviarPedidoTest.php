<?php

declare(strict_types=1);

use App\Domain\Compartilhado\Idioma;
use App\Domain\Orcamento\PrazoDesejado;
use App\Domain\Orcamento\StatusDoPedido;
use App\Infrastructure\Notificacao\NovoPedidoDeOrcamento;
use App\Infrastructure\Persistencia\Eloquent\Models\PedidoDeOrcamentoModel;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Storage;

use function Pest\Laravel\from;
use function Pest\Laravel\post;

beforeEach(function (): void {
    Mail::fake();
    Storage::fake('pedidos');
    config(['grs.pedidos.email' => 'pedidos@example.test']);
});

test('o pedido é gravado, com as fotos no disco privado, e a GRS é avisada pela fila', function (): void {
    post('/orcamento', formularioDeOrcamento(['fotos' => [
        UploadedFile::fake()->image('minha casa.jpg', 800, 600),
        UploadedFile::fake()->image('terreno.png', 300, 300),
    ]]))
        ->assertRedirect('/orcamento')
        ->assertSessionHasNoErrors()
        ->assertSessionHas('pedido_enviado', ['nome' => 'Pessoa', 'servico' => 'quadras']);

    $pedido = PedidoDeOrcamentoModel::query()->sole();

    expect($pedido->servico)->toBe('quadras')
        ->and($pedido->cidade)->toBe('Curitiba, PR')
        ->and($pedido->prazo)->toBe(PrazoDesejado::DeUmATresMeses)
        ->and($pedido->whatsapp)->toBe('5541900000000')
        ->and($pedido->idioma)->toBe(Idioma::Portugues)
        ->and($pedido->status)->toBe(StatusDoPedido::Novo)
        ->and($pedido->fotos)->toHaveCount(2)
        ->and($pedido->fotos[0])->toStartWith("{$pedido->id}/")->toEndWith('.jpg')
        ->and($pedido->fotos[0])->not->toContain('casa');

    Storage::disk('pedidos')->assertExists($pedido->fotos);
    Mail::assertQueued(NovoPedidoDeOrcamento::class, fn (NovoPedidoDeOrcamento $email): bool => $email->hasTo('pedidos@example.test')
        && $email->pedido->is($pedido));
});

test('só serviço, nome, WhatsApp e autorização são obrigatórios', function (): void {
    post('/en/quote', ['servico' => 'laser', 'nome' => 'Test', 'whatsapp' => '41900000000', 'consentimento' => '1', 'cidade' => ''])
        ->assertRedirect('/en/quote')
        ->assertSessionHasNoErrors();

    $pedido = PedidoDeOrcamentoModel::query()->sole();

    expect($pedido->idioma)->toBe(Idioma::Ingles)
        ->and($pedido->cidade)->toBeNull()
        ->and($pedido->prazo)->toBeNull()
        ->and($pedido->email)->toBeNull()
        ->and($pedido->fotos)->toBe([]);
});

test('cada campo errado tem a sua mensagem e nada é gravado', function (string $campo, mixed $valor, string $mensagem): void {
    from('/orcamento')->post('/orcamento', formularioDeOrcamento([$campo => $valor]))
        ->assertRedirect('/orcamento')
        ->assertSessionHasErrors([$campo => $mensagem]);

    expect(PedidoDeOrcamentoModel::query()->count())->toBe(0);
    Mail::assertNothingOutgoing();
})->with([
    'sem serviço' => ['servico', '', 'Escolha um serviço para continuar.'],
    'serviço que não existe' => ['servico', 'piscina', 'Escolha um serviço para continuar.'],
    'sem nome' => ['nome', ' ', 'Informe seu nome.'],
    'WhatsApp sem DDD' => ['whatsapp', '90000-0000', 'Informe um WhatsApp com DDD.'],
    'WhatsApp vazio' => ['whatsapp', '', 'Informe um WhatsApp com DDD.'],
    'e-mail inválido' => ['email', 'voce@', 'Informe um e-mail válido ou deixe em branco.'],
    'prazo inventado' => ['prazo', 'ontem', 'Escolha um dos prazos da lista.'],
    'descrição enorme' => ['descricao', str_repeat('a', 2001), 'Escreva em até 2.000 letras.'],
    'sem autorização' => ['consentimento', false, 'Precisamos da sua autorização para responder.'],
]);

test('os erros saem em inglês no site em inglês', function (): void {
    from('/en/quote')->post('/en/quote', formularioDeOrcamento(['nome' => '', 'servico' => 'piscina']))
        ->assertSessionHasErrors(['nome' => 'Please enter your name.']);
    from('/en/quote')->post('/en/quote', formularioDeOrcamento(['servico' => 'piscina']))
        ->assertSessionHasErrors(['servico' => 'Choose a service to continue.']);
});

test('arquivo que não é foto, grande demais ou em excesso é recusado', function (Closure $fotos, string $chave, string $mensagem): void {
    from('/orcamento')->post('/orcamento', formularioDeOrcamento(['fotos' => $fotos()]))
        ->assertSessionHasErrors([$chave => $mensagem]);

    expect(PedidoDeOrcamentoModel::query()->count())->toBe(0)
        ->and(Storage::disk('pedidos')->allFiles())->toBe([]);
})->with([
    'script com nome de foto' => [
        fn (): array => [new UploadedFile(__FILE__, 'foto.jpg', 'image/jpeg', test: true)],
        'fotos.0', 'Envie só fotos JPG, PNG ou WebP, de até 8 MB cada.',
    ],
    'mais de 8 MB' => [
        fn (): array => [UploadedFile::fake()->image('foto.jpg')->size(8193)],
        'fotos.0', 'Envie só fotos JPG, PNG ou WebP, de até 8 MB cada.',
    ],
    'foto cortada no começo' => [
        fn (): array => [
            UploadedFile::fake()->image('boa.jpg'),
            UploadedFile::fake()->createWithContent('foto.jpg', "\xFF\xD8\xFF\xE0\x00\x10JFIF\x00\x01"),
        ],
        'fotos', 'Envie só fotos JPG, PNG ou WebP, de até 8 MB cada.',
    ],
    'seis fotos' => [
        fn (): array => array_fill(0, 6, UploadedFile::fake()->image('foto.jpg')),
        'fotos', 'Envie no máximo 5 fotos.',
    ],
]);

test('com erro no formulário, os dados da pessoa não ficam guardados na sessão', function (): void {
    from('/orcamento')->post('/orcamento', formularioDeOrcamento(['servico' => '']))->assertSessionHasErrors('servico');

    expect(session()->getOldInput())->not->toHaveKeys(['nome', 'whatsapp', 'email', 'descricao']);
});

test('sem e-mail configurado, o pedido é gravado e o problema vai para o log', function (): void {
    config(['grs.pedidos.email' => null]);
    Log::shouldReceive('critical')->once();

    post('/orcamento', formularioDeOrcamento())->assertSessionHasNoErrors();

    expect(PedidoDeOrcamentoModel::query()->count())->toBe(1);
    Mail::assertNothingOutgoing();
});

test('se a fila falha, o pedido continua gravado e o visitante não vê erro', function (): void {
    Mail::shouldReceive('to')->andThrow(new RuntimeException('fila fora'));

    post('/orcamento', formularioDeOrcamento())->assertRedirect('/orcamento')->assertSessionHas('pedido_enviado');

    expect(PedidoDeOrcamentoModel::query()->count())->toBe(1);
});

test('as respostas às perguntas do serviço são gravadas', function (): void {
    post('/orcamento', formularioDeOrcamento(['servico' => 'skate', 'especificacoes' => [
        'quantidade' => '2',
        'itens_da_pista' => ['rampas', 'half-pipe'],
        'superficie' => '',
        'material' => 'inox',
    ]]))->assertSessionHasNoErrors();

    expect(PedidoDeOrcamentoModel::query()->sole()->especificacoes)
        ->toEqual(['quantidade' => 2, 'itens_da_pista' => ['half-pipe', 'rampas']]);
});

test('uma resposta que não existe na lista volta com o erro na pergunta certa', function (): void {
    from('/orcamento')->post('/orcamento', formularioDeOrcamento(['especificacoes' => ['pintura' => 'dourada']]))
        ->assertSessionHasErrors(['especificacoes.pintura' => 'Confira esta resposta ou deixe em branco.']);

    expect(PedidoDeOrcamentoModel::query()->count())->toBe(0);
});
