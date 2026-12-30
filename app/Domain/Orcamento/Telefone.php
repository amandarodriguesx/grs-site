<?php

declare(strict_types=1);

namespace App\Domain\Orcamento;

/** O WhatsApp de quem pede o orçamento. */
final readonly class Telefone
{
    private const string BRASIL = '55';

    /** Só dígitos, com DDI: é o formato do link wa.me. */
    public string $numero;

    /**
     * Aceita número do Brasil com DDD, escrito de qualquer jeito, e de outro país quando começa com "+".
     */
    public function __construct(string $digitado)
    {
        $limpo = preg_replace('/[\s().-]+/u', '', $digitado) ?? '';

        if (preg_match('/^\+?\d+$/D', $limpo) !== 1) {
            throw new TelefoneInvalido;
        }

        $comDdi = str_starts_with($limpo, '+');
        $digitos = ltrim($limpo, '+');

        if (! $comDdi) {
            // O zero antes do DDD, como em 041.
            $digitos = preg_replace('/^0(?=\d{10,11}$)/D', '', $digitos) ?? '';

            if (in_array(strlen($digitos), [10, 11], true)) {
                $digitos = self::BRASIL.$digitos;
            }
        }

        // No Brasil, celular tem 9 dígitos e começa com 9; fixo tem 8 e também pode ter WhatsApp.
        $valido = str_starts_with($digitos, self::BRASIL)
            ? preg_match('/^55[1-9]{2}(9\d{8}|[2-5]\d{7})$/D', $digitos) === 1
            : $comDdi && preg_match('/^[1-9]\d{7,14}$/D', $digitos) === 1;

        if (! $valido) {
            throw new TelefoneInvalido;
        }

        $this->numero = $digitos;
    }

    /** Para as pessoas lerem: (41) 99999-8888, ou +351912345678 em outro país. */
    public function formatado(): string
    {
        if (! str_starts_with($this->numero, self::BRASIL)) {
            return "+{$this->numero}";
        }

        return sprintf('(%s) %s-%s', substr($this->numero, 2, 2), substr($this->numero, 4, -4), substr($this->numero, -4));
    }
}
