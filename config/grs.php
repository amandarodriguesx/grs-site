<?php

declare(strict_types=1);

return [
    /*
     * Grupos de lang/ que vão para o React. Cada um existe em pt_BR e em en, com as mesmas chaves.
     * Depois de mudar um texto ou esta lista: sail npm run textos.
     */
    'grupos_de_texto' => ['layout', 'home', 'orcamento', 'especificacoes', 'privacidade'],

    /*
     * Contatos que aparecem no site. Vazios até o cliente confirmar; a página mostra um marcador no lugar.
     */
    'contato' => [
        'whatsapp' => env('GRS_WHATSAPP') ?: null,
        'email' => env('GRS_EMAIL_CONTATO') ?: null,
    ],

    /*
     * Pedidos de orçamento (docs/04-seguranca.md). No ambiente local, sem GRS_EMAIL_PEDIDOS, o aviso vai para um
     * endereço fictício e aparece no Mailpit.
     */
    'pedidos' => [
        'email' => env('GRS_EMAIL_PEDIDOS') ?: (env('APP_ENV') === 'local' ? 'pedidos@example.test' : null),
        'limite_por_hora' => [
            'ip' => 5,
            'telefone' => 3,
        ],
    ],

    /*
     * Cloudflare Turnstile. Sem a chave, o captcha é dispensado só no ambiente local e nos testes; em produção, o
     * envio é recusado.
     */
    'captcha' => [
        'chave_do_site' => env('TURNSTILE_SITE_KEY') ?: null,
        'chave_secreta' => env('TURNSTILE_SECRET_KEY') ?: null,
    ],
];
