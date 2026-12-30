<?php

declare(strict_types=1);

use function Pest\Laravel\get;

test('toda resposta leva os cabeçalhos de segurança', function (string $caminho): void {
    get($caminho)
        ->assertHeader('X-Content-Type-Options', 'nosniff')
        ->assertHeader('X-Frame-Options', 'DENY')
        ->assertHeader('Referrer-Policy', 'strict-origin-when-cross-origin')
        ->assertHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()')
        ->assertHeader('Content-Security-Policy-Report-Only');
})->with(['/', '/en', '/admin/login', '/nao-existe']);

test('no site, só roda script com o nonce daquela resposta', function (): void {
    $politica = fn (): string => (string) get('/')->headers->get('Content-Security-Policy-Report-Only');
    $primeira = $politica();

    expect($primeira)->toMatch("/script-src 'self' 'nonce-[A-Za-z0-9]{40}'/");
    expect($primeira)->not->toContain('unsafe-inline');
    expect($primeira)->not->toContain('unsafe-eval');
    expect($politica())->not->toBe($primeira);
});

test('o nonce do cabeçalho é o mesmo do HTML', function (): void {
    $resposta = get('/');

    preg_match("/'nonce-([^']+)'/", (string) $resposta->headers->get('Content-Security-Policy-Report-Only'), $achado);

    $resposta->assertSee('<meta property="csp-nonce" nonce="'.($achado[1] ?? 'sem nonce').'">', false);
});

test('HSTS só vai em produção e com HTTPS', function (): void {
    get('https://localhost/')->assertHeaderMissing('Strict-Transport-Security');

    app()->detectEnvironment(fn (): string => 'production');

    get('https://localhost/')->assertHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
    get('http://localhost/')->assertHeaderMissing('Strict-Transport-Security');
});

test('as fontes vêm do próprio site, e nenhuma visita passa pelo Google', function (): void {
    $resposta = get('/');

    $resposta->assertSee('as="font" type="font/woff2" crossorigin', false);

    foreach ([(string) $resposta->getContent(), (string) $resposta->headers->get('Content-Security-Policy-Report-Only')] as $texto) {
        expect($texto)->not->toMatch('/fonts\.(googleapis|gstatic)\.com/');
    }
});
