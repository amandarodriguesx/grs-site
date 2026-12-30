<?php

declare(strict_types=1);

namespace App\Domain\Compartilhado;

final readonly class Email
{
    public string $endereco;

    public function __construct(string $endereco)
    {
        $endereco = trim($endereco);

        if (filter_var($endereco, FILTER_VALIDATE_EMAIL) === false) {
            throw new EmailInvalido;
        }

        $this->endereco = $endereco;
    }
}
