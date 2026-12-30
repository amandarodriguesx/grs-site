<?php

declare(strict_types=1);

use App\Domain\Compartilhado\Email;
use App\Domain\Compartilhado\EmailInvalido;

test('aceita um e-mail e tira os espaços em volta', function (): void {
    expect((new Email(' voce@example.com '))->endereco)->toBe('voce@example.com');
});

test('recusa e-mail inválido, inclusive com quebra de linha para injetar cabeçalho', function (string $endereco): void {
    expect(fn (): Email => new Email($endereco))->toThrow(EmailInvalido::class);
})->with(['', 'voce', 'voce@', '@example.com', 'a b@example.com', "voce@example.com\r\nBcc: outro@example.com"]);
