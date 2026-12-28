<?php

declare(strict_types=1);

return [
    /*
     * Grupos de lang/ que vão para o React. Cada um existe em pt_BR e em en, com as mesmas chaves.
     * Depois de mudar um texto ou esta lista: sail npm run textos.
     */
    'grupos_de_texto' => ['layout', 'provisoria'],

    /*
     * Contatos que aparecem no site. Vazios até o cliente confirmar; a página mostra um marcador no lugar.
     */
    'contato' => [
        'whatsapp' => env('GRS_WHATSAPP') ?: null,
        'email' => env('GRS_EMAIL_CONTATO') ?: null,
    ],
];
