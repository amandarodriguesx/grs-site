<?php

declare(strict_types=1);

use App\Infrastructure\Persistencia\Eloquent\Models\PedidoDeOrcamentoModel;
use Illuminate\Support\Facades\Mail;

use function Pest\Laravel\from;
use function Pest\Laravel\travel;

beforeEach(function (): void {
    Mail::fake();
});

test('o mesmo telefone envia até 3 pedidos por hora, escrito de qualquer jeito', function (): void {
    foreach (['41900000000', '(41) 90000-0000', '+55 41 90000-0000'] as $whatsapp) {
        from('/orcamento')->post('/orcamento', formularioDeOrcamento(['whatsapp' => $whatsapp]))->assertSessionHasNoErrors();
    }

    from('/orcamento')->post('/orcamento', formularioDeOrcamento())
        ->assertRedirect('/orcamento')
        ->assertSessionHasErrors(['envio' => 'Você já enviou vários pedidos. Tente de novo mais tarde ou fale com a gente no WhatsApp.']);
    expect(PedidoDeOrcamentoModel::query()->count())->toBe(3);

    travel(61)->minutes();
    from('/orcamento')->post('/orcamento', formularioDeOrcamento())->assertSessionHasNoErrors();
});

test('o mesmo IP envia até 5 pedidos por hora, e o aviso sai no idioma do endereço', function (): void {
    foreach (range(1, 5) as $n) {
        from('/en/quote')->post('/en/quote', formularioDeOrcamento(['whatsapp' => "4190000000{$n}"]))->assertSessionHasNoErrors();
    }

    from('/en/quote')->post('/en/quote', formularioDeOrcamento(['whatsapp' => '41900000009']))
        ->assertSessionHasErrors(['envio' => 'You have already sent several requests. Please try again later or message us on WhatsApp.']);
});

test('errar o formulário não gasta tentativa', function (): void {
    foreach (range(1, 6) as $n) {
        from('/orcamento')->post('/orcamento', formularioDeOrcamento(['nome' => '']))->assertSessionHasErrors('nome');
    }

    from('/orcamento')->post('/orcamento', formularioDeOrcamento())->assertSessionHasNoErrors();
});

test('insistir com o captcha recusado gasta tentativa', function (): void {
    config(['grs.captcha.chave_secreta' => 'chave-de-teste']);

    foreach (range(1, 3) as $n) {
        from('/orcamento')->post('/orcamento', formularioDeOrcamento())->assertSessionHasErrors('captcha');
    }

    from('/orcamento')->post('/orcamento', formularioDeOrcamento())->assertSessionHasErrors('envio');
});
