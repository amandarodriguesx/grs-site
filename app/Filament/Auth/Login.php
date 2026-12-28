<?php

declare(strict_types=1);

namespace App\Filament\Auth;

use DanHarrin\LivewireRateLimiting\Exceptions\TooManyRequestsException;
use Filament\Auth\Http\Responses\Contracts\LoginResponse;
use Filament\Auth\Pages\Login as LoginDoFilament;
use Filament\Support\Components\Attributes\Exposed;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;

/**
 * Login do painel com bloqueio de 15 minutos após 5 erros de senha ou de código (docs/04-seguranca.md).
 * O limite por minuto do Filament continua valendo por cima deste.
 */
class Login extends LoginDoFilament
{
    public const int MAXIMO_DE_ERROS = 5;

    public const int SEGUNDOS_DE_BLOQUEIO = 15 * 60;

    #[Exposed]
    public function authenticate(): ?LoginResponse
    {
        $chave = $this->chaveDoBloqueio();

        if (RateLimiter::tooManyAttempts($chave, self::MAXIMO_DE_ERROS)) {
            $this->getRateLimitedNotification(new TooManyRequestsException(
                static::class,
                'authenticate',
                (string) request()->ip(),
                RateLimiter::availableIn($chave),
            ))?->send();

            return null;
        }

        $enviandoCodigo = $this->isSubmittingMultiFactorChallenge();

        try {
            $resposta = parent::authenticate();
        } catch (ValidationException $erro) {
            $senhaRecusada = array_key_exists('data.email', $erro->errors());

            // Erro de senha já foi contado em throwFailureValidationException().
            if ($enviandoCodigo && ! $senhaRecusada) {
                $this->contarErro();
            }

            throw $erro;
        }

        if ($resposta instanceof LoginResponse) {
            RateLimiter::clear($chave);
        }

        return $resposta;
    }

    protected function throwFailureValidationException(): never
    {
        $this->contarErro();

        parent::throwFailureValidationException();
    }

    private function contarErro(): void
    {
        RateLimiter::hit($this->chaveDoBloqueio(), self::SEGUNDOS_DE_BLOQUEIO);
    }

    private function chaveDoBloqueio(): string
    {
        $email = $this->data['email'] ?? '';

        return 'login-painel:'.hash('sha256', Str::lower(is_string($email) ? $email : '').'|'.request()->ip());
    }
}
