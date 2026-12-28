<?php

declare(strict_types=1);

// Mensagens das regras usadas no projeto. Regra nova num formulário: acrescente a mensagem aqui.
return [
    'accepted' => 'É preciso aceitar o campo :attribute.',
    'array' => 'O campo :attribute precisa ser uma lista.',
    'between' => [
        'array' => 'O campo :attribute precisa ter entre :min e :max itens.',
        'file' => 'O arquivo :attribute precisa ter entre :min e :max KB.',
        'numeric' => 'O campo :attribute precisa estar entre :min e :max.',
        'string' => 'O campo :attribute precisa ter entre :min e :max caracteres.',
    ],
    'boolean' => 'O campo :attribute precisa ser sim ou não.',
    'confirmed' => 'A confirmação do campo :attribute não confere.',
    'current_password' => 'A senha está incorreta.',
    'date' => 'O campo :attribute precisa ser uma data válida.',
    'digits' => 'O campo :attribute precisa ter :digits dígitos.',
    'digits_between' => 'O campo :attribute precisa ter entre :min e :max dígitos.',
    'email' => 'O campo :attribute precisa ser um e-mail válido.',
    'enum' => 'O valor escolhido em :attribute é inválido.',
    'exists' => 'O valor escolhido em :attribute é inválido.',
    'file' => 'O campo :attribute precisa ser um arquivo.',
    'image' => 'O campo :attribute precisa ser uma imagem.',
    'in' => 'O valor escolhido em :attribute é inválido.',
    'integer' => 'O campo :attribute precisa ser um número inteiro.',
    'max' => [
        'array' => 'O campo :attribute pode ter no máximo :max itens.',
        'file' => 'O arquivo :attribute pode ter no máximo :max KB.',
        'numeric' => 'O campo :attribute pode ser no máximo :max.',
        'string' => 'O campo :attribute pode ter no máximo :max caracteres.',
    ],
    'mimes' => 'O arquivo :attribute precisa ser do tipo: :values.',
    'mimetypes' => 'O arquivo :attribute precisa ser do tipo: :values.',
    'min' => [
        'array' => 'O campo :attribute precisa ter pelo menos :min itens.',
        'file' => 'O arquivo :attribute precisa ter pelo menos :min KB.',
        'numeric' => 'O campo :attribute precisa ser pelo menos :min.',
        'string' => 'O campo :attribute precisa ter pelo menos :min caracteres.',
    ],
    'numeric' => 'O campo :attribute precisa ser um número.',
    'password' => [
        'letters' => 'O campo :attribute precisa ter pelo menos uma letra.',
        'mixed' => 'O campo :attribute precisa ter letras maiúsculas e minúsculas.',
        'numbers' => 'O campo :attribute precisa ter pelo menos um número.',
        'symbols' => 'O campo :attribute precisa ter pelo menos um símbolo.',
        'uncompromised' => 'Este valor de :attribute apareceu num vazamento de dados. Escolha outro.',
    ],
    'regex' => 'O formato do campo :attribute é inválido.',
    'required' => 'O campo :attribute é obrigatório.',
    'required_if' => 'O campo :attribute é obrigatório quando :other é :value.',
    'required_with' => 'O campo :attribute é obrigatório quando :values está preenchido.',
    'required_without' => 'O campo :attribute é obrigatório quando :values não está preenchido.',
    'same' => 'Os campos :attribute e :other precisam ser iguais.',
    'size' => [
        'array' => 'O campo :attribute precisa ter :size itens.',
        'file' => 'O arquivo :attribute precisa ter :size KB.',
        'numeric' => 'O campo :attribute precisa ser :size.',
        'string' => 'O campo :attribute precisa ter :size caracteres.',
    ],
    'string' => 'O campo :attribute precisa ser um texto.',
    'unique' => 'Este valor de :attribute já está em uso.',
    'uploaded' => 'Falha ao enviar o arquivo :attribute.',
    'url' => 'O campo :attribute precisa ser um endereço válido.',

    'attributes' => [],
];
