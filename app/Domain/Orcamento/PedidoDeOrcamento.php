<?php

declare(strict_types=1);

namespace App\Domain\Orcamento;

use App\Domain\Catalogo\Servico;
use App\Domain\Compartilhado\Idioma;
use DateTimeImmutable;

/** O pedido que chega pelo site. Só existe com a autorização do visitante, dada em `recebidoEm`. */
final readonly class PedidoDeOrcamento
{
    public const int MAXIMO_DE_FOTOS = 5;

    /**
     * @param  string  $servico  código do serviço
     * @param  Idioma  $idioma  o do site quando a pessoa pediu, para a resposta sair na mesma língua
     * @param  list<string>  $fotos  onde cada foto foi guardada, segundo ArmazenamentoDeFotos
     */
    private function __construct(
        public string $id,
        public string $servico,
        public DetalhesDaObra $detalhes,
        public Contato $contato,
        public Idioma $idioma,
        public StatusDoPedido $status,
        public DateTimeImmutable $recebidoEm,
        public array $fotos = [],
    ) {}

    /** @param string $id o de PedidoDeOrcamentoRepositorio::proximoId() */
    public static function novo(
        string $id,
        Servico $servico,
        DetalhesDaObra $detalhes,
        Contato $contato,
        Idioma $idioma,
        bool $autorizouUsoDosDados,
        DateTimeImmutable $agora,
    ): self {
        if (! $autorizouUsoDosDados) {
            throw new ConsentimentoAusente;
        }

        return new self($id, $servico->codigo, $detalhes, $contato, $idioma, StatusDoPedido::Novo, $agora);
    }

    /** @param list<string> $fotos */
    public function comFotos(array $fotos): self
    {
        if (count($fotos) > self::MAXIMO_DE_FOTOS) {
            throw new MuitasFotos;
        }

        return new self($this->id, $this->servico, $this->detalhes, $this->contato, $this->idioma, $this->status, $this->recebidoEm, $fotos);
    }
}
