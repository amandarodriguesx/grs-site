<?php

declare(strict_types=1);

// Só em português: quem lê é a GRS.
return [
    'novo_pedido' => [
        'assunto' => 'Pedido de orçamento: :servico · :nome',
        'titulo' => 'Novo pedido de orçamento',
        'especificacoes' => 'Especificações',
        'campos' => [
            'servico' => 'Serviço',
            'cidade' => 'Cidade',
            'prazo' => 'Prazo desejado',
            'medidas' => 'Medidas aproximadas',
            'descricao' => 'O que a pessoa precisa',
            'nome' => 'Nome',
            'whatsapp' => 'WhatsApp',
            'email' => 'E-mail',
            'idioma' => 'Idioma para responder',
            'recebido_em' => 'Recebido em',
        ],
        'prazos' => [
            'o-quanto-antes' => 'O quanto antes',
            '1-a-3-meses' => 'Em 1 a 3 meses',
            'mais-de-3-meses' => 'Mais de 3 meses',
            'sem-data' => 'Ainda sem data',
        ],
        'idiomas' => [
            'pt_BR' => 'Português',
            'en' => 'Inglês',
        ],
        'fotos' => '{0} Nenhuma foto enviada.|{1} 1 foto em anexo.|[2,*] :count fotos em anexo.',
        'responder' => 'Responder no WhatsApp',
    ],
];
