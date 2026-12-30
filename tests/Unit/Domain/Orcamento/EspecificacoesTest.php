<?php

declare(strict_types=1);

use App\Domain\Orcamento\EspecificacaoInvalida;
use App\Domain\Orcamento\Especificacoes;

test('guarda só o que foi respondido, limpo e na ordem das perguntas', function (): void {
    $especificacoes = Especificacoes::para('skate', [
        'local_da_obra' => '  Bairro   Centro ',
        'itens_da_pista' => ['rampas', 'half-pipe', 'rampas'],
        'medidas_de_cada' => "20 x 10 m\r\n 8 x 6 m\n",
        'quantidade' => '2',
        'nivel' => '',
        'area_total' => null,
    ]);

    expect($especificacoes->respostas)->toBe([
        'quantidade' => 2,
        'medidas_de_cada' => '20 x 10 m; 8 x 6 m',
        'itens_da_pista' => ['half-pipe', 'rampas'],
        'local_da_obra' => 'Bairro Centro',
    ]);
});

test('ignora resposta a pergunta de outro serviço', function (): void {
    expect(Especificacoes::para('laser', ['material' => 'inox', 'local_da_obra' => 'Centro', 'inventada' => 'x'])->respostas)
        ->toBe(['material' => 'inox']);
});

test('os detalhes da pintura só valem para pintura com detalhes', function (): void {
    expect(Especificacoes::para('quadras', ['pintura' => 'uma-cor', 'detalhes_da_pintura' => 'logo'])->respostas)
        ->toBe(['pintura' => 'uma-cor'])
        ->and(Especificacoes::para('quadras', ['pintura' => 'com-detalhes', 'detalhes_da_pintura' => 'logo'])->respostas)
        ->toBe(['pintura' => 'com-detalhes', 'detalhes_da_pintura' => 'logo']);
});

test('recusa a resposta que não serve e diz qual é a pergunta', function (string $pergunta, mixed $resposta): void {
    expect(fn (): Especificacoes => Especificacoes::para('skate', [$pergunta => $resposta]))
        ->toThrow(function (EspecificacaoInvalida $erro) use ($pergunta): void {
            expect($erro->pergunta)->toBe($pergunta);
        });
})->with([
    'opção que não existe' => ['superficie', 'gelo'],
    'lista onde cabe uma opção' => ['superficie', ['skatelite']],
    'uma opção onde cabe uma lista' => ['itens_da_pista', 'rampas'],
    'lista com opção que não existe' => ['itens_da_pista', ['rampas', 'gelo']],
    'número zero' => ['quantidade', '0'],
    'número grande demais' => ['quantidade', '100'],
    'número quebrado' => ['quantidade', '1.5'],
    'texto comprido demais' => ['area_total', str_repeat('a', 101)],
    'lista onde cabe texto' => ['area_total', ['20 m']],
]);
