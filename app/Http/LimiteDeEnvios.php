<?php

declare(strict_types=1);

namespace App\Http;

use App\Domain\Orcamento\Telefone;
use App\Domain\Orcamento\TelefoneInvalido;
use Illuminate\Cache\RateLimiting\Limit;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;
use Symfony\Component\HttpFoundation\Response;

/** Quantos pedidos cabem numa hora, por IP e por telefone (docs/04-seguranca.md). */
final class LimiteDeEnvios
{
    /** @return list<Limit> */
    public function limites(Request $request): array
    {
        $limites = [$this->limite('ip', (string) $request->ip())];
        $telefone = $this->telefone($request);

        if ($telefone !== null) {
            $limites[] = $this->limite('telefone', $telefone);
        }

        return $limites;
    }

    private function limite(string $tipo, string $valor): Limit
    {
        return Limit::perHour(config()->integer("grs.pedidos.limite_por_hora.{$tipo}"))
            ->by("{$tipo}:{$valor}")
            // Quem errou um campo não gasta uma tentativa.
            ->after(fn (Response $resposta): bool => ! ($resposta instanceof RedirectResponse
                && $resposta->exception instanceof ValidationException))
            ->response(fn (): RedirectResponse => back()->withErrors(['envio' => __('orcamento.erros.limite')]));
    }

    /** O mesmo número escrito de outro jeito conta como o mesmo telefone. */
    private function telefone(Request $request): ?string
    {
        $digitado = $request->input('whatsapp');

        try {
            return (new Telefone(is_string($digitado) ? $digitado : ''))->numero;
        } catch (TelefoneInvalido) {
            return null;
        }
    }
}
