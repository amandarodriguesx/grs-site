<?php

declare(strict_types=1);

namespace App\Application\Orcamento\AbrirFormularioDeOrcamento;

final readonly class PerguntaDoFormulario
{
    /**
     * @param  list<string>  $opcoes
     * @param  int  $limite  letras de um texto ou o maior número aceito
     * @param  array{string, string}|null  $soSe  a pergunta e a resposta que fazem esta aparecer
     */
    public function __construct(
        public string $codigo,
        public string $tipo,
        public array $opcoes,
        public int $limite,
        public ?array $soSe,
    ) {}
}
