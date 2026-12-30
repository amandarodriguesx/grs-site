<?php

declare(strict_types=1);

use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

pest()->extend(TestCase::class)->use(RefreshDatabase::class)->in('Feature');

/**
 * Um pedido como o formulário envia.
 *
 * @param  array<string, mixed>  $mudancas
 * @return array<string, mixed>
 */
function formularioDeOrcamento(array $mudancas = []): array
{
    return [
        'servico' => 'quadras',
        'cidade' => 'Curitiba, PR',
        'prazo' => '1-a-3-meses',
        'medidas' => 'Quadra de 20 x 40 m',
        'descricao' => "Quadra coberta\npara o condomínio",
        'nome' => 'Pessoa de Teste',
        'whatsapp' => '(41) 90000-0000',
        'email' => 'voce@example.com',
        'consentimento' => true,
        ...$mudancas,
    ];
}
