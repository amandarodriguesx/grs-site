<?php

declare(strict_types=1);

use Illuminate\Support\Arr;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\Route;
use Illuminate\Support\Str;
use Inertia\Testing\AssertableInertia;

use function Pest\Laravel\get;

test('o idioma do endereço vale para o HTML, o canonical e o hreflang', function (string $caminho, string $tag): void {
    get($caminho)
        ->assertSee('<html lang="'.$tag.'">', false)
        ->assertInertia(fn (AssertableInertia $pagina): AssertableInertia => $pagina
            ->where('idioma', [
                'atual' => $tag,
                'canonical' => url($caminho),
                'alternativas' => [
                    ['tag' => 'pt-BR', 'url' => url('/')],
                    ['tag' => 'en', 'url' => url('/en')],
                ],
            ]));
})->with([
    'português' => ['/', 'pt-BR'],
    'inglês' => ['/en', 'en'],
]);

test('o seletor de idioma leva à mesma página, com o endereço traduzido', function (): void {
    get('/en/quote')->assertInertia(fn (AssertableInertia $pagina): AssertableInertia => $pagina
        ->where('idioma.alternativas', [
            ['tag' => 'pt-BR', 'url' => url('/orcamento')],
            ['tag' => 'en', 'url' => url('/en/quote')],
        ]));
});

test('o canonical ignora o que vem depois da interrogação', function (): void {
    get('/en?utm_source=teste')->assertInertia(fn (AssertableInertia $pagina): AssertableInertia => $pagina
        ->where('idioma.canonical', url('/en')));
});

test('o navegador em inglês não muda o idioma do endereço', function (): void {
    get('/', ['Accept-Language' => 'en-US'])->assertSee('<html lang="pt-BR">', false);
});

test('toda página pública existe nos dois idiomas', function (): void {
    $nomes = array_keys(Route::getRoutes()->getRoutesByName());
    $paginas = fn (string $sigla): array => array_values(array_map(
        fn (string $nome): string => Str::after($nome, '.'),
        array_filter($nomes, fn (string $nome): bool => Str::startsWith($nome, $sigla.'.')),
    ));

    expect($paginas('pt'))->not->toBeEmpty()->toEqualCanonicalizing($paginas('en'));
});

test('cada texto do site existe nos dois idiomas', function (): void {
    foreach (array_filter(config()->array('grs.grupos_de_texto'), is_string(...)) as $grupo) {
        $portugues = Arr::wrap(require lang_path("pt_BR/{$grupo}.php"));
        $ingles = Arr::wrap(require lang_path("en/{$grupo}.php"));

        expect(array_keys(Arr::dot($ingles)))->toEqualCanonicalizing(array_keys(Arr::dot($portugues)));
    }
});

test('os tipos dos textos estão em dia', function (): void {
    expect(Artisan::call('grs:gerar-tipos-dos-textos', ['--check' => true]))->toBe(0);
});
