<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">

        {{-- O Vite e o Inertia leem daqui o nonce dos estilos que criam no navegador. --}}
        <meta property="csp-nonce" nonce="{{ Vite::cspNonce() }}">

        <link rel="icon" href="/brand/grs-icone-512.png" type="image/png" sizes="512x512">
        <link rel="apple-touch-icon" href="/brand/grs-icone-180.png">

        {{-- As fontes do título e do texto da primeira tela (resources/css/fontes.css). --}}
        @foreach (['@fontsource/saira/files/saira-latin-800-italic.woff2', '@fontsource/barlow/files/barlow-latin-400-normal.woff2'] as $fonte)
            <link rel="preload" href="{{ Vite::asset('node_modules/'.$fonte) }}" as="font" type="font/woff2" crossorigin>
        @endforeach

        @viteReactRefresh
        @vite(['resources/css/app.css', 'resources/js/app.tsx', "resources/js/pages/{$page['component']}.tsx"])
        <x-inertia::head>
            <title>{{ config('app.name') }}</title>
        </x-inertia::head>
    </head>
    <body>
        <x-inertia::app />
    </body>
</html>
