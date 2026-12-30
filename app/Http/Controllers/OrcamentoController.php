<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Application\Orcamento\AbrirFormularioDeOrcamento\AbrirFormularioDeOrcamento;
use App\Domain\Compartilhado\Idioma;
use Illuminate\Http\Request;
use Inertia\Response;

/** O formulário e, logo depois do envio, a confirmação: os dois no mesmo endereço. */
final class OrcamentoController extends Controller
{
    public function __invoke(Request $request, AbrirFormularioDeOrcamento $abrirFormulario): Response
    {
        $servico = $request->query('servico');

        return $this->pagina('Orcamento', ['orcamento', 'especificacoes'], [
            'formulario' => $abrirFormulario->executar(
                Idioma::from(app()->getLocale()),
                is_string($servico) ? $servico : '',
            ),
            'enviado' => $request->session()->get('pedido_enviado'),
            'chaveDoCaptcha' => config('grs.captcha.chave_do_site'),
        ]);
    }
}
