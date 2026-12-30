<?php

declare(strict_types=1);

use App\Domain\Orcamento\Telefone;
use App\Domain\Orcamento\TelefoneInvalido;

test('guarda o número com DDI, escrito de qualquer jeito', function (string $digitado, string $numero, string $formatado): void {
    $telefone = new Telefone($digitado);

    expect($telefone->numero)->toBe($numero)
        ->and($telefone->formatado())->toBe($formatado);
})->with([
    'celular com máscara' => ['(41) 90000-0000', '5541900000000', '(41) 90000-0000'],
    'só dígitos' => ['41900000000', '5541900000000', '(41) 90000-0000'],
    'zero antes do DDD' => ['041 90000 0000', '5541900000000', '(41) 90000-0000'],
    'com +55' => ['+55 41 90000-0000', '5541900000000', '(41) 90000-0000'],
    'com 55 sem o +' => ['55 41 90000.0000', '5541900000000', '(41) 90000-0000'],
    'DDD 55 não é confundido com o DDI' => ['(55) 90000-0000', '5555900000000', '(55) 90000-0000'],
    'fixo' => ['(41) 3000-0000', '554130000000', '(41) 3000-0000'],
    'outro país' => ['+351 900 000 000', '351900000000', '+351900000000'],
]);

test('recusa número sem DDD, incompleto ou que não é número', function (string $digitado): void {
    expect(fn (): Telefone => new Telefone($digitado))->toThrow(TelefoneInvalido::class);
})->with([
    'vazio' => '',
    'sem DDD' => '90000-0000',
    'DDD com zero' => '(40) 90000-0000',
    'celular sem o nono dígito' => '(41) 9000-0000',
    'dígito a mais' => '(41) 90000-00000',
    'letras' => 'me liga 41900000000',
    '+55 incompleto' => '+55 41 9000',
    'outro país sem o +' => '351900000000',
    'outro país curto demais' => '+351 900',
    'quebra de linha no fim com texto' => "41900000000\nolá",
    'codificação quebrada' => "\xff41900000000",
]);
