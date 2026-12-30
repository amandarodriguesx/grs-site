<?php

declare(strict_types=1);

namespace App\Infrastructure\Captcha;

use App\Application\Orcamento\Portas\CaptchaRecusado;
use App\Application\Orcamento\Portas\VerificadorDeCaptcha;
use Illuminate\Http\Client\ConnectionException;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

/** Cloudflare Turnstile. Na dúvida, recusa: o visitante pode tentar de novo ou chamar no WhatsApp. */
final readonly class TurnstileVerificadorDeCaptcha implements VerificadorDeCaptcha
{
    private const string ENDERECO = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';

    /** @param bool $dispensarSemChave só no ambiente local e nos testes */
    public function __construct(private ?string $chaveSecreta, private bool $dispensarSemChave) {}

    public function verificar(?string $token, ?string $ip): void
    {
        if ($this->chaveSecreta === null) {
            if ($this->dispensarSemChave) {
                return;
            }

            Log::critical('Pedido de orçamento recusado: falta a chave TURNSTILE_SECRET_KEY.');

            throw new CaptchaRecusado;
        }

        if ($token === null || $token === '' || ! $this->aprovado($this->chaveSecreta, $token, $ip)) {
            throw new CaptchaRecusado;
        }
    }

    private function aprovado(string $chaveSecreta, string $token, ?string $ip): bool
    {
        try {
            $resposta = Http::asForm()->timeout(5)->post(self::ENDERECO, array_filter([
                'secret' => $chaveSecreta,
                'response' => $token,
                'remoteip' => $ip,
            ]));
        } catch (ConnectionException) {
            Log::error('O Turnstile não respondeu.');

            return false;
        }

        if ($resposta->failed()) {
            Log::error('O Turnstile respondeu com erro.', ['status' => $resposta->status()]);
        }

        return $resposta->json('success') === true;
    }
}
