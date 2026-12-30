<?php

declare(strict_types=1);

namespace App\Domain\Compartilhado;

/** Limpeza de texto digitado pelo visitante. */
final class Texto
{
    /** Troca quebras de linha e espaços repetidos por um espaço só. Texto com codificação quebrada volta vazio. */
    public static function emUmaLinha(string $texto): string
    {
        return trim(preg_replace('/[\s\p{Cc}]+/u', ' ', $texto) ?? '');
    }
}
