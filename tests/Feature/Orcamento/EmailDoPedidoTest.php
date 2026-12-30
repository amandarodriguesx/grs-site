<?php

declare(strict_types=1);

use App\Infrastructure\Notificacao\NovoPedidoDeOrcamento;
use App\Infrastructure\Persistencia\Eloquent\Models\PedidoDeOrcamentoModel;
use Illuminate\Http\UploadedFile;
use Illuminate\Mail\SendQueuedMailable;
use Illuminate\Support\Facades\Queue;
use Illuminate\Support\Facades\Storage;

use function Pest\Laravel\post;

beforeEach(function (): void {
    Queue::fake();
    Storage::fake('pedidos');
    config(['grs.pedidos.email' => 'pedidos@example.test']);
});

/** @param array<string, mixed> $mudancas */
function emailDoPedido(array $mudancas = [], string $caminho = '/orcamento'): NovoPedidoDeOrcamento
{
    post($caminho, formularioDeOrcamento($mudancas))->assertSessionHasNoErrors();

    return new NovoPedidoDeOrcamento(PedidoDeOrcamentoModel::query()->sole());
}

test('o e-mail traz o pedido inteiro, em português, e responde para a pessoa', function (): void {
    $email = emailDoPedido(caminho: '/en/quote');

    $email->assertHasSubject('Pedido de orçamento: Quadras de futebol sintético · Pessoa de Teste');
    $email->assertHasReplyTo('voce@example.com');

    foreach (['Quadras de futebol sintético', 'Curitiba, PR', 'Em 1 a 3 meses', 'Quadra de 20 x 40 m', 'para o condomínio', '(41) 90000-0000', 'Inglês', 'Nenhuma foto enviada.', 'Todos os direitos reservados.', 'https://wa.me/5541900000000'] as $texto) {
        $email->assertSeeInHtml($texto, false);
    }
});

test('as fotos vão em anexo', function (): void {
    $email = emailDoPedido(['fotos' => [UploadedFile::fake()->image('a.jpg'), UploadedFile::fake()->image('b.jpg')]]);

    expect($email->attachments())->toHaveCount(2);
    $email->assertSeeInHtml('2 fotos em anexo.');
});

test('o que a pessoa escreve não vira HTML nem link no e-mail', function (): void {
    $email = emailDoPedido([
        'nome' => '[Clique aqui](https://malicioso.example)',
        'descricao' => "<script>alert(1)</script>\n[Pague aqui](https://malicioso.example)\n    # titulo",
    ]);

    $html = $email->render();

    expect($html)->toContain('Pague aqui')
        ->and($html)->not->toContain('<script>alert')
        ->and($html)->not->toContain('href="https://malicioso.example');
});

test('na fila vai só o código do pedido, nunca os dados da pessoa', function (): void {
    emailDoPedido();

    Queue::assertPushed(SendQueuedMailable::class, function (SendQueuedMailable $tarefa): bool {
        $conteudo = serialize($tarefa);

        expect($conteudo)->toContain(PedidoDeOrcamentoModel::query()->sole()->id);

        foreach (['Pessoa', '5541900000000', 'voce@example.com'] as $dadoPessoal) {
            expect($conteudo)->not->toContain($dadoPessoal);
        }

        return true;
    });
});

test('o e-mail mostra as especificações em português, e só as respondidas', function (): void {
    $email = emailDoPedido(['servico' => 'skate', 'especificacoes' => [
        'quantidade' => '2',
        'itens_da_pista' => ['half-pipe', 'rampas'],
        'pintura' => 'com-detalhes',
        'detalhes_da_pintura' => '[Logo](https://malicioso.example) na rampa',
    ]], '/en/quote');

    $email->assertSeeInOrderInHtml(['Especificações', 'Quantas no mesmo local', '2', 'O que a pista deve ter', 'Half-pipe, Rampas', 'Com desenho, logo ou detalhes', 'Detalhes da pintura', 'na rampa']);
    $email->assertDontSeeInHtml('Superfície da pista');
    $email->assertDontSeeInHtml('href="https://malicioso.example', false);
});

test('sem especificações, o título delas não aparece', function (): void {
    emailDoPedido()->assertDontSeeInHtml('Especificações');
});
