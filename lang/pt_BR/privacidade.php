<?php

declare(strict_types=1);

// Texto provisório: o cliente precisa revisar antes do lançamento (docs/09-decisoes-em-aberto.md).
// Mudou o que o site coleta, guarda ou envia a outro serviço? Atualize aqui e em lang/en.
return [
    'meta' => [
        'titulo' => 'Política de privacidade · GRS Indústria Metalúrgica',
        'descricao' => 'Quais dados o site da GRS recebe, para que servem, por quanto tempo ficam guardados e como pedir para apagar os seus.',
    ],
    'titulo' => 'Política de privacidade',
    'introducao' => 'Quais dados o site da GRS recebe, para que servem e como pedir para ver, corrigir ou apagar os seus.',
    'aviso' => 'Texto provisório, em revisão. Os trechos entre colchetes ainda serão preenchidos.',
    'responsavel' => [
        'titulo' => 'Quem cuida dos seus dados',
        'texto' => 'A GRS Indústria Metalúrgica, CNPJ [CNPJ], é a responsável pelos dados enviados por este site. Quem responde por este assunto é [nome do responsável].',
    ],
    'coleta' => [
        'titulo' => 'Quais dados recebemos',
        'texto' => 'O que você preenche no pedido de orçamento e o mínimo para o site funcionar:',
        'itens' => [
            'contato' => 'Nome, WhatsApp e, se você quiser, e-mail.',
            'obra' => 'Cidade, local, prazo, medidas e o que mais você contar sobre a obra.',
            'fotos' => 'Fotos do local, se você enviar. O site retira delas informações escondidas, como a localização por GPS.',
            'tecnicos' => 'Endereço IP e tipo de navegador, para o site funcionar e para evitar envios em excesso.',
        ],
    ],
    'uso' => [
        'titulo' => 'Para que usamos',
        'texto' => 'Para responder ao seu pedido e preparar o orçamento, com a autorização que você dá no formulário. Não vendemos seus dados nem os usamos para propaganda.',
    ],
    'terceiros' => [
        'titulo' => 'Quem mais recebe',
        'texto' => 'Só os serviços de que o site precisa. Alguns podem tratar dados fora do Brasil:',
        'itens' => [
            'hospedagem' => 'Hospedagem do site e envio de e-mails: [empresas contratadas].',
            'cloudflare' => 'Cloudflare Turnstile, que confere se quem envia o pedido é uma pessoa.',
            'google' => 'Google Fonts, que entrega as letras usadas nas páginas e recebe o seu endereço IP.',
            'whatsapp' => 'WhatsApp, se você escolher conversar por lá.',
        ],
    ],
    'prazo' => [
        'titulo' => 'Por quanto tempo guardamos',
        'texto' => 'O pedido e as fotos ficam guardados por até 24 meses depois do último contato. Depois disso, são apagados.',
    ],
    'cookies' => [
        'titulo' => 'Cookies',
        'texto' => 'Usamos só os cookies necessários para o site funcionar e proteger o formulário. Nenhum é de propaganda ou de rastreamento.',
    ],
    'direitos' => [
        'titulo' => 'Seus direitos',
        'texto' => 'Você pode, a qualquer momento e sem custo:',
        'itens' => [
            'ver' => 'Saber se temos dados seus e receber uma cópia.',
            'corrigir' => 'Corrigir o que estiver errado ou desatualizado.',
            'apagar' => 'Pedir para apagar os seus dados.',
            'retirar' => 'Retirar a autorização que você deu no formulário.',
        ],
        'como_pedir' => 'Para pedir, fale com a gente:',
        'anpd' => 'Se o seu pedido não for atendido, você também pode procurar a Autoridade Nacional de Proteção de Dados (ANPD).',
    ],
];
