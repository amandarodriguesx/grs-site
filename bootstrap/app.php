<?php

declare(strict_types=1);

use App\Domain\Compartilhado\ErroDeDominio;
use App\Http\Erros\ErroNoFormulario;
use App\Http\Middleware\CabecalhosDeSeguranca;
use App\Http\Middleware\DefinirIdioma;
use App\Http\Middleware\HandleInertiaRequests;
use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;
use Illuminate\Http\Middleware\AddLinkHeadersForPreloadedAssets;
use Illuminate\Http\Request;
use Illuminate\Routing\Middleware\ThrottleRequests;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware): void {
        $middleware->append(CabecalhosDeSeguranca::class);
        $middleware->web(append: [
            HandleInertiaRequests::class,
            AddLinkHeadersForPreloadedAssets::class,
        ]);
        // O aviso de limite de envios precisa sair no idioma do endereço.
        $middleware->prependToPriorityList(ThrottleRequests::class, DefinirIdioma::class);
    })
    ->withExceptions(function (Exceptions $exceptions): void {
        $exceptions->map(ErroDeDominio::class, ErroNoFormulario::de(...));
        // Com erro no formulário, o React já tem o que foi digitado: não guarda dado pessoal na sessão.
        $exceptions->dontFlash(['nome', 'whatsapp', 'email', 'cidade', 'medidas', 'descricao', 'especificacoes', 'captcha']);
        $exceptions->shouldRenderJsonWhen(
            fn (Request $request) => $request->is('api/*') || $request->expectsJson(),
        );
    })->create();
