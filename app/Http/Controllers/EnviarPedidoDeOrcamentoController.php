<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Application\Orcamento\EnviarPedidoDeOrcamento\EnviarPedidoDeOrcamento;
use App\Domain\Compartilhado\Idioma;
use App\Http\Requests\EnviarPedidoDeOrcamentoRequest;
use Illuminate\Http\RedirectResponse;

final class EnviarPedidoDeOrcamentoController extends Controller
{
    public function __invoke(EnviarPedidoDeOrcamentoRequest $request, EnviarPedidoDeOrcamento $enviarPedido): RedirectResponse
    {
        $enviado = $enviarPedido->executar($request->paraDados());

        // Pela sessão, nunca pelo endereço: ninguém abre o pedido de outra pessoa. A tela vem na etapa 8.
        return to_route(Idioma::from(app()->getLocale())->sigla().'.orcamento')->with('pedido_enviado', [
            'nome' => $enviado->primeiroNome,
            'servico' => $enviado->servico,
        ]);
    }
}
