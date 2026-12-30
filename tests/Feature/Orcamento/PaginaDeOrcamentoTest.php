<?php

declare(strict_types=1);

use Illuminate\Support\Facades\Mail;
use Inertia\Testing\AssertableInertia;

use function Pest\Laravel\followingRedirects;
use function Pest\Laravel\get;

test('a página abre nos dois idiomas, com os serviços e as perguntas de cada um', function (string $caminho, string $titulo, string $servico): void {
    get($caminho)
        ->assertOk()
        ->assertInertia(fn (AssertableInertia $pagina): AssertableInertia => $pagina
            ->component('Orcamento')
            ->where('textos.orcamento.titulo', $titulo)
            ->has('textos.especificacoes.perguntas')
            ->has('formulario.servicos', 5)
            ->where('formulario.servicos.1.codigo', 'skate')
            ->where('formulario.servicos.1.titulo', $servico)
            ->where('formulario.servicos.1.perguntas.0', [
                'codigo' => 'quantidade', 'tipo' => 'numero', 'opcoes' => [], 'limite' => 99, 'soSe' => null,
            ])
            ->where('formulario.servicoMarcado', null)
            ->has('formulario.prazos', 4)
            ->where('enviado', null));
})->with([
    'português' => ['/orcamento', 'Conte sobre a sua obra', 'Pistas de skate'],
    'inglês' => ['/en/quote', 'Tell us about your project', 'Skate parks'],
]);

test('o serviço do endereço já vem marcado, e um que não existe é ignorado', function (string $busca, ?string $marcado): void {
    get('/orcamento?'.$busca)->assertInertia(fn (AssertableInertia $pagina): AssertableInertia => $pagina
        ->where('formulario.servicoMarcado', $marcado));
})->with([
    ['servico=quadras', 'quadras'],
    ['servico=piscina', null],
    ['servico[]=quadras', null],
]);

test('a confirmação aparece depois do envio e some ao abrir a página de novo', function (): void {
    Mail::fake();

    followingRedirects()->post('/en/quote', formularioDeOrcamento())
        ->assertInertia(fn (AssertableInertia $pagina): AssertableInertia => $pagina
            ->component('Orcamento')
            ->where('enviado', ['nome' => 'Pessoa', 'servico' => 'quadras']));

    get('/en/quote')->assertInertia(fn (AssertableInertia $pagina): AssertableInertia => $pagina->where('enviado', null));
});

test('só a chave pública do captcha vai para a página', function (): void {
    config(['grs.captcha' => ['chave_do_site' => 'publica', 'chave_secreta' => 'nao-pode-sair']]);

    get('/orcamento')
        ->assertInertia(fn (AssertableInertia $pagina): AssertableInertia => $pagina->where('chaveDoCaptcha', 'publica'))
        ->assertDontSee('nao-pode-sair');
});
