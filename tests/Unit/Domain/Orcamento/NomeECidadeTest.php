<?php

declare(strict_types=1);

use App\Domain\Orcamento\Cidade;
use App\Domain\Orcamento\CidadeInvalida;
use App\Domain\Orcamento\Nome;
use App\Domain\Orcamento\NomeInvalido;

test('o nome fica numa linha só e sabe qual é o primeiro', function (): void {
    $nome = new Nome("  Ângela \n  de  Teste ");

    expect($nome->completo)->toBe('Ângela de Teste')
        ->and($nome->primeiro())->toBe('Ângela');
});

test('a cidade é guardada como a pessoa escreveu', function (): void {
    expect((new Cidade(' Curitiba,  PR '))->nome)->toBe('Curitiba, PR');
});

test('o limite conta letras com acento como uma só', function (): void {
    expect((new Nome(str_repeat('é', Nome::LIMITE)))->completo)->toHaveLength(Nome::LIMITE);
});

test('recusa nome e cidade vazios ou longos demais', function (string $digitado): void {
    expect(fn (): Nome => new Nome($digitado))->toThrow(NomeInvalido::class)
        ->and(fn (): Cidade => new Cidade($digitado))->toThrow(CidadeInvalida::class);
})->with(['', " \n ", str_repeat('a', 101), "\xff"]);
