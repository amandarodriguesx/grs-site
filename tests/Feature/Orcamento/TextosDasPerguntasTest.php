<?php

declare(strict_types=1);

use App\Domain\Catalogo\ServicoRepositorio;
use App\Domain\Orcamento\PerguntasDoServico;
use Illuminate\Support\Facades\Lang;

test('toda pergunta e toda opção têm texto nas duas línguas', function (string $idioma): void {
    foreach (app(ServicoRepositorio::class)->todos() as $servico) {
        foreach (PerguntasDoServico::de($servico->codigo) as $pergunta) {
            $chaves = ["perguntas.{$pergunta->codigo}", ...array_map(fn (string $opcao): string => "opcoes.{$pergunta->codigo}.{$opcao}", $pergunta->opcoes)];

            foreach ($chaves as $chave) {
                expect(Lang::hasForLocale("especificacoes.{$chave}", $idioma))->toBeTrue("Falta {$chave} em {$idioma}");
            }
        }
    }
})->with(['pt_BR', 'en']);
