<?php

declare(strict_types=1);

use Inertia\Testing\AssertableInertia;

use function Pest\Laravel\get;

test('a home mostra os cinco serviços, no idioma do endereço', function (string $caminho, string $hero, string $servico): void {
    get($caminho)
        ->assertOk()
        ->assertInertia(fn (AssertableInertia $pagina): AssertableInertia => $pagina
            ->component('Home')
            ->where('textos.home.hero.titulo_linha_1', $hero)
            ->has('servicos', 5)
            ->where('servicos.0.codigo', 'quadras')
            ->where('servicos.0.destaque', true)
            ->where('servicos.1.titulo', [$servico, $servico === 'Skate' ? 'parks' : 'skate'])
            ->where('servicos.4.codigo', 'laser'));
})->with([
    'português' => ['/', 'Soluções completas', 'Pistas de'],
    'inglês' => ['/en', 'Complete solutions', 'Skate'],
]);

test('a home mostra as obras em destaque, sem inventar nome, cidade nem ano', function (string $caminho, string $foto, string $marcador): void {
    get($caminho)
        ->assertOk()
        ->assertInertia(fn (AssertableInertia $pagina): AssertableInertia => $pagina
            ->has('projetos', 3)
            ->where('projetos.0.categoria', 'quadras')
            ->where('projetos.2.descricaoDaFoto', $foto)
            ->where('projetos.0.nome', null)
            ->where('projetos.0.cidade', null)
            ->where('projetos.0.ano', null)
            ->where('textos.home.obras.sem_cidade', $marcador));
})->with([
    'português' => ['/', 'Interior de galpão em estrutura metálica com mezanino e escada', '[Cidade]'],
    'inglês' => ['/en', 'Interior of a steel frame warehouse with a mezzanine and stairs', '[City]'],
]);
