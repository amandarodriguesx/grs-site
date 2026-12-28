<?php

declare(strict_types=1);

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Vite;
use Symfony\Component\HttpFoundation\Response;

/** Cabeçalhos de docs/04-seguranca.md. A CSP só relata até a fase 4 (ADR 0010). */
final class CabecalhosDeSeguranca
{
    /** @param Closure(Request): Response $next */
    public function handle(Request $request, Closure $next): Response
    {
        $painel = $request->is('admin', 'admin/*');
        $politica = $painel ? $this->politicaDoPainel() : $this->politicaDoSite(Vite::useCspNonce());

        $response = $next($request);

        $response->headers->add([
            'X-Content-Type-Options' => 'nosniff',
            'X-Frame-Options' => 'DENY',
            'Referrer-Policy' => 'strict-origin-when-cross-origin',
            'Permissions-Policy' => 'camera=(), microphone=(), geolocation=()',
            'Content-Security-Policy-Report-Only' => $this->montar($politica),
        ]);

        if (app()->isProduction() && $request->isSecure()) {
            $response->headers->set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
        }

        return $response;
    }

    /** @return array<string, list<string>> */
    private function politicaDoSite(string $nonce): array
    {
        $vite = $this->servidorDoVite();

        return [
            ...$this->politicaComum(),
            'script-src' => ["'self'", "'nonce-{$nonce}'", 'https://challenges.cloudflare.com', ...$vite],
            'style-src' => ["'self'", "'nonce-{$nonce}'", 'https://fonts.googleapis.com', ...$vite],
            'font-src' => ["'self'", 'https://fonts.gstatic.com'],
            'img-src' => ["'self'", 'data:', ...$vite],
            'connect-src' => ["'self'", ...$vite, ...str_replace('http', 'ws', $vite)],
            'frame-src' => ['https://challenges.cloudflare.com'],
        ];
    }

    /**
     * O Filament usa scripts e estilos no próprio HTML e o Alpine avalia expressões, por isso é mais aberta.
     *
     * @return array<string, list<string>>
     */
    private function politicaDoPainel(): array
    {
        return [
            ...$this->politicaComum(),
            'script-src' => ["'self'", "'unsafe-inline'", "'unsafe-eval'"],
            'style-src' => ["'self'", "'unsafe-inline'"],
            'font-src' => ["'self'", 'data:'],
            'img-src' => ["'self'", 'data:', 'blob:', 'https://ui-avatars.com'],
            'connect-src' => ["'self'"],
        ];
    }

    /** @return array<string, list<string>> */
    private function politicaComum(): array
    {
        return [
            'default-src' => ["'self'"],
            'base-uri' => ["'self'"],
            'form-action' => ["'self'"],
            'object-src' => ["'none'"],
        ];
    }

    /**
     * Com `npm run dev`, os arquivos vêm do Vite, em outra porta.
     *
     * @return list<string>
     */
    private function servidorDoVite(): array
    {
        if (! app()->isLocal() || ! Vite::isRunningHot()) {
            return [];
        }

        return [rtrim((string) file_get_contents(Vite::hotFile()))];
    }

    /** @param array<string, list<string>> $politica */
    private function montar(array $politica): string
    {
        return implode('; ', array_map(
            fn (string $diretiva, array $origens): string => $diretiva.' '.implode(' ', $origens),
            array_keys($politica),
            $politica,
        ));
    }
}
