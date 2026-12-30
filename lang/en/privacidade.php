<?php

declare(strict_types=1);

// Texto provisório: o cliente precisa revisar antes do lançamento (docs/09-decisoes-em-aberto.md).
return [
    'meta' => [
        'titulo' => 'Privacy policy · GRS Indústria Metalúrgica',
        'descricao' => 'What data the GRS website receives, what it is for, how long it is kept and how to ask us to delete yours.',
    ],
    'titulo' => 'Privacy policy',
    'introducao' => 'What data the GRS website receives, what it is for and how to ask to see, correct or delete yours.',
    'aviso' => 'Draft text, under review. The parts in brackets are still to be filled in.',
    'responsavel' => [
        'titulo' => 'Who looks after your data',
        'texto' => 'GRS Indústria Metalúrgica, CNPJ (Brazilian company number) [CNPJ], is responsible for the data sent through this website. The person in charge of this matter is [nome do responsável].',
    ],
    'coleta' => [
        'titulo' => 'What data we receive',
        'texto' => 'What you fill in on the quote request and the minimum the website needs to work:',
        'itens' => [
            'contato' => 'Name, WhatsApp number and, if you wish, email.',
            'obra' => 'City, location, timeline, measurements and anything else you tell us about the project.',
            'fotos' => 'Photos of the site, if you send them. The website removes hidden information from them, such as GPS location.',
            'tecnicos' => 'IP address and browser type, so the website works and to prevent excessive requests.',
        ],
    ],
    'uso' => [
        'titulo' => 'What we use it for',
        'texto' => 'To reply to your request and prepare the quote, with the permission you give in the form. We do not sell your data or use it for advertising.',
    ],
    'terceiros' => [
        'titulo' => 'Who else receives it',
        'texto' => 'Only the services the website needs. Some may process data outside Brazil:',
        'itens' => [
            'hospedagem' => 'Website hosting and email delivery: [empresas contratadas].',
            'cloudflare' => 'Cloudflare Turnstile, which checks that the request is sent by a person.',
            'google' => 'Google Fonts, which delivers the typefaces used on the pages and receives your IP address.',
            'whatsapp' => 'WhatsApp, if you choose to talk to us there.',
        ],
    ],
    'prazo' => [
        'titulo' => 'How long we keep it',
        'texto' => 'The request and the photos are kept for up to 24 months after the last contact. After that, they are deleted.',
    ],
    'cookies' => [
        'titulo' => 'Cookies',
        'texto' => 'We only use the cookies needed for the website to work and to protect the form. None are for advertising or tracking.',
    ],
    'direitos' => [
        'titulo' => 'Your rights',
        'texto' => 'At any time and free of charge, you can:',
        'itens' => [
            'ver' => 'Find out whether we have your data and receive a copy.',
            'corrigir' => 'Correct anything that is wrong or out of date.',
            'apagar' => 'Ask us to delete your data.',
            'retirar' => 'Withdraw the permission you gave in the form.',
        ],
        'como_pedir' => 'To make a request, contact us:',
        'anpd' => 'If your request is not met, you can also contact the Brazilian data protection authority (ANPD).',
    ],
];
