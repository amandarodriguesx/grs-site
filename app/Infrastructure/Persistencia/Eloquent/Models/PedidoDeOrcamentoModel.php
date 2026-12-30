<?php

declare(strict_types=1);

namespace App\Infrastructure\Persistencia\Eloquent\Models;

use App\Domain\Compartilhado\Idioma;
use App\Domain\Orcamento\PrazoDesejado;
use App\Domain\Orcamento\StatusDoPedido;
use Carbon\CarbonImmutable;
use Illuminate\Database\Eloquent\Model;

/**
 * @property string $id
 * @property string $servico
 * @property string|null $cidade
 * @property PrazoDesejado|null $prazo
 * @property string|null $medidas
 * @property string|null $descricao
 * @property array<string, string|int|list<string>> $especificacoes
 * @property string $nome
 * @property string $whatsapp
 * @property string|null $email
 * @property Idioma $idioma
 * @property StatusDoPedido $status
 * @property list<string> $fotos
 * @property CarbonImmutable $recebido_em
 */
final class PedidoDeOrcamentoModel extends Model
{
    public $incrementing = false;

    protected $table = 'pedidos_de_orcamento';

    protected $keyType = 'string';

    protected $guarded = [];

    /** @return array<string, string> */
    protected function casts(): array
    {
        return [
            'prazo' => PrazoDesejado::class,
            'idioma' => Idioma::class,
            'status' => StatusDoPedido::class,
            'especificacoes' => 'array',
            'fotos' => 'array',
            'recebido_em' => 'immutable_datetime',
        ];
    }
}
