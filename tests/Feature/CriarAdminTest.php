<?php

declare(strict_types=1);

use App\Models\User;
use Illuminate\Support\Facades\Hash;
use Illuminate\Testing\PendingCommand;

use function Pest\Laravel\artisan;
use function Pest\Laravel\assertDatabaseCount;

function criarAdmin(string $senha, string $repetida): PendingCommand
{
    $comando = artisan('grs:criar-admin');
    assert($comando instanceof PendingCommand);

    return $comando
        ->expectsQuestion('Nome', 'Pessoa de Teste')
        ->expectsQuestion('E-mail', 'teste@example.com')
        ->expectsQuestion('Senha', $senha)
        ->expectsQuestion('Repita a senha', $repetida);
}

test('cria um usuário do painel com a senha protegida', function (): void {
    criarAdmin('uma senha bem longa', 'uma senha bem longa')->assertSuccessful()->run();

    $usuario = User::sole();

    expect($usuario->email)->toBe('teste@example.com')
        ->and(Hash::check('uma senha bem longa', $usuario->password))->toBeTrue();
});

test('não cria o usuário quando as senhas são diferentes', function (): void {
    criarAdmin('uma senha bem longa', 'outra senha bem longa')->assertFailed()->run();

    assertDatabaseCount('users', 0);
});
