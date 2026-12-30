<?php

declare(strict_types=1);

namespace App\Infrastructure\Persistencia\Eloquent;

use App\Domain\Orcamento\PedidoDeOrcamento;
use App\Domain\Orcamento\PedidoDeOrcamentoRepositorio;
use App\Infrastructure\Persistencia\Eloquent\Models\PedidoDeOrcamentoModel;
use Illuminate\Support\Str;

final class EloquentPedidoDeOrcamentoRepositorio implements PedidoDeOrcamentoRepositorio
{
    public function proximoId(): string
    {
        return (string) Str::uuid();
    }

    public function salvar(PedidoDeOrcamento $pedido): void
    {
        PedidoDeOrcamentoModel::query()->updateOrCreate(['id' => $pedido->id], [
            'servico' => $pedido->servico,
            'cidade' => $pedido->detalhes->cidade?->nome,
            'prazo' => $pedido->detalhes->prazo,
            'medidas' => $pedido->detalhes->medidas,
            'descricao' => $pedido->detalhes->descricao,
            'especificacoes' => $pedido->detalhes->especificacoes->respostas,
            'nome' => $pedido->contato->nome->completo,
            'whatsapp' => $pedido->contato->whatsapp->numero,
            'email' => $pedido->contato->email?->endereco,
            'idioma' => $pedido->idioma,
            'status' => $pedido->status,
            'fotos' => $pedido->fotos,
            'recebido_em' => $pedido->recebidoEm,
        ]);
    }
}
