<?php

declare(strict_types=1);

namespace App\Console\Commands;

use App\Models\User;
use Illuminate\Console\Attributes\Description;
use Illuminate\Console\Attributes\Signature;
use Illuminate\Console\Command;

use function Laravel\Prompts\password;
use function Laravel\Prompts\text;

/** A senha é sempre perguntada, nunca opção, para não ficar no histórico do terminal. */
#[Signature('grs:criar-admin')]
#[Description('Cria um usuário do painel')]
class CriarAdmin extends Command
{
    private const int TAMANHO_MINIMO_DA_SENHA = 12;

    public function handle(): int
    {
        $nome = text('Nome', required: 'Informe o nome.');
        $email = text('E-mail', required: 'Informe o e-mail.', validate: $this->validarEmail(...));
        $senha = password(
            'Senha',
            required: 'Informe a senha.',
            validate: fn (string $valor): ?string => mb_strlen($valor) < self::TAMANHO_MINIMO_DA_SENHA
                ? 'Use pelo menos '.self::TAMANHO_MINIMO_DA_SENHA.' caracteres.'
                : null,
        );

        if (password('Repita a senha') !== $senha) {
            $this->components->error('As senhas não são iguais. Nenhum usuário foi criado.');

            return self::FAILURE;
        }

        User::create(['name' => $nome, 'email' => $email, 'password' => $senha]);

        $this->components->info('Usuário criado. O app autenticador é configurado no primeiro acesso a /admin.');

        return self::SUCCESS;
    }

    private function validarEmail(string $valor): ?string
    {
        if (filter_var($valor, FILTER_VALIDATE_EMAIL) === false) {
            return 'E-mail inválido.';
        }

        return User::where('email', $valor)->exists() ? 'Já existe um usuário com este e-mail.' : null;
    }
}
