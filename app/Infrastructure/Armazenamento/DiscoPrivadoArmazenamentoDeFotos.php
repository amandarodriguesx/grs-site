<?php

declare(strict_types=1);

namespace App\Infrastructure\Armazenamento;

use App\Application\Orcamento\Portas\ArmazenamentoDeFotos;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

/** Uma pasta por pedido, em storage/app/private/pedidos. O nome original do arquivo não é usado. */
final readonly class DiscoPrivadoArmazenamentoDeFotos implements ArmazenamentoDeFotos
{
    public const string DISCO = 'pedidos';

    public function __construct(private RegravadorDeFoto $regravador) {}

    public function guardar(string $pedido, array $arquivos): array
    {
        return array_map(function (string $arquivo) use ($pedido): string {
            $caminho = $pedido.'/'.Str::uuid().'.jpg';
            Storage::disk(self::DISCO)->put($caminho, $this->regravador->regravar($arquivo));

            return $caminho;
        }, $arquivos);
    }

    public function apagar(string $pedido): void
    {
        Storage::disk(self::DISCO)->deleteDirectory($pedido);
    }
}
