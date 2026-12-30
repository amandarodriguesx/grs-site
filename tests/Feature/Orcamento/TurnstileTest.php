<?php

declare(strict_types=1);

use App\Application\Orcamento\Portas\CaptchaRecusado;
use App\Infrastructure\Captcha\TurnstileVerificadorDeCaptcha;
use Illuminate\Http\Client\ConnectionException;
use Illuminate\Http\Client\Request;
use Illuminate\Support\Facades\Http;

beforeEach(function (): void {
    Http::preventStrayRequests();
});

function turnstile(?string $chave = 'chave-de-teste', bool $dispensar = false): TurnstileVerificadorDeCaptcha
{
    return new TurnstileVerificadorDeCaptcha($chave, $dispensar);
}

test('aceita quando o Turnstile confirma', function (): void {
    Http::fake(['challenges.cloudflare.com/*' => Http::response(['success' => true])]);

    turnstile()->verificar('token', '203.0.113.1');

    Http::assertSent(fn (Request $pedido): bool => $pedido['secret'] === 'chave-de-teste'
        && $pedido['response'] === 'token'
        && $pedido['remoteip'] === '203.0.113.1');
});

test('recusa quando o Turnstile nega, dá erro ou não responde', function (Closure $resposta): void {
    Http::fake(['challenges.cloudflare.com/*' => $resposta]);

    expect(fn () => turnstile()->verificar('token', null))->toThrow(CaptchaRecusado::class);
})->with([
    'nega' => [fn () => Http::response(['success' => false])],
    'erro' => [fn () => Http::response('erro', 500)],
    'não responde' => [fn () => throw new ConnectionException('tempo esgotado')],
]);

test('sem token, recusa sem chamar o Turnstile', function (): void {
    expect(fn () => turnstile()->verificar(null, null))->toThrow(CaptchaRecusado::class);
});

test('sem chave, só o ambiente local e os testes passam; em produção o envio é recusado', function (): void {
    turnstile(chave: null, dispensar: true)->verificar(null, null);

    expect(fn () => turnstile(chave: null)->verificar('token', null))->toThrow(CaptchaRecusado::class);
});
