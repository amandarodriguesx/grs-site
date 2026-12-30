<?php

declare(strict_types=1);

namespace App\Domain\Orcamento;

/** As respostas às perguntas do serviço, já conferidas e na ordem em que foram perguntadas. */
final readonly class Especificacoes
{
    /** @param array<string, string|int|list<string>> $respostas só o que a pessoa respondeu */
    private function __construct(public array $respostas) {}

    public static function nenhuma(): self
    {
        return new self([]);
    }

    /**
     * Resposta a uma pergunta que o serviço não tem fica de fora: a pessoa pode ter trocado de serviço no meio.
     *
     * @param  array<array-key, mixed>  $respostas  como vieram do formulário
     */
    public static function para(string $servico, array $respostas): self
    {
        $aceitas = [];

        foreach (PerguntasDoServico::de($servico) as $pergunta) {
            if ($pergunta->soSe !== null && ($aceitas[$pergunta->soSe[0]] ?? null) !== $pergunta->soSe[1]) {
                continue;
            }

            $resposta = $pergunta->ler($respostas[$pergunta->codigo] ?? null);

            if ($resposta !== null) {
                $aceitas[$pergunta->codigo] = $resposta;
            }
        }

        return new self($aceitas);
    }
}
