<?php

declare(strict_types=1);

namespace App\Application\Orcamento\EnviarPedidoDeOrcamento;

use App\Domain\Compartilhado\Idioma;
use App\Domain\Orcamento\PrazoDesejado;
use DateTimeImmutable;

/** O que veio do formulário, ainda como texto. Quem valida é o domínio. */
final readonly class DadosDoPedido
{
    /**
     * @param  list<string>  $fotos  caminhos temporários dos arquivos recebidos
     * @param  array<array-key, mixed>  $especificacoes  respostas às perguntas do serviço, pelo código
     */
    public function __construct(
        public string $servico,
        public string $nome,
        public string $whatsapp,
        public bool $autorizouUsoDosDados,
        public Idioma $idioma,
        public DateTimeImmutable $recebidoEm,
        public string $email = '',
        public string $cidade = '',
        public ?PrazoDesejado $prazo = null,
        public string $medidas = '',
        public string $descricao = '',
        public array $fotos = [],
        public ?string $tokenDoCaptcha = null,
        public ?string $ip = null,
        public array $especificacoes = [],
    ) {}
}
