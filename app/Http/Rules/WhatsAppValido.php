<?php

declare(strict_types=1);

namespace App\Http\Rules;

use App\Domain\Orcamento\Telefone;
use App\Domain\Orcamento\TelefoneInvalido;
use Closure;
use Illuminate\Contracts\Validation\ValidationRule;

/** A regra é a do domínio; aqui ela só aparece junto com os outros erros do formulário. */
final class WhatsAppValido implements ValidationRule
{
    public function validate(string $attribute, mixed $value, Closure $fail): void
    {
        try {
            new Telefone(is_string($value) ? $value : '');
        } catch (TelefoneInvalido) {
            $fail('orcamento.erros.whatsapp')->translate();
        }
    }
}
