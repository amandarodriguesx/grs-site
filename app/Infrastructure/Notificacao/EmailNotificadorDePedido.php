<?php

declare(strict_types=1);

namespace App\Infrastructure\Notificacao;

use App\Application\Orcamento\Portas\NotificadorDePedido;
use App\Domain\Orcamento\PedidoDeOrcamento;
use App\Infrastructure\Persistencia\Eloquent\Models\PedidoDeOrcamentoModel;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use Throwable;

/** O pedido já está no banco: se o aviso falhar, o visitante não precisa mandar tudo de novo. */
final readonly class EmailNotificadorDePedido implements NotificadorDePedido
{
    public function __construct(private ?string $destinatario) {}

    public function avisarGrs(PedidoDeOrcamento $pedido): void
    {
        if ($this->destinatario === null) {
            Log::critical('Pedido gravado sem aviso por e-mail: falta GRS_EMAIL_PEDIDOS.', ['pedido' => $pedido->id]);

            return;
        }

        try {
            Mail::to($this->destinatario)->send(
                new NovoPedidoDeOrcamento(PedidoDeOrcamentoModel::query()->findOrFail($pedido->id)),
            );
        } catch (Throwable $erro) {
            report($erro);
        }
    }
}
