<?php

declare(strict_types=1);

namespace App\Domain\Orcamento;

use App\Domain\Compartilhado\Texto;

/** Uma pergunta opcional sobre a obra. O texto dela fica em lang/, pelo código. */
final readonly class Pergunta
{
    /**
     * @param  list<string>  $opcoes
     * @param  int  $limite  letras de um texto ou o maior número aceito
     * @param  array{string, string}|null  $soSe  só vale quando a outra pergunta tem esta resposta
     */
    private function __construct(
        public string $codigo,
        public TipoDePergunta $tipo,
        public array $opcoes = [],
        public int $limite = 0,
        public ?array $soSe = null,
    ) {}

    /** @param array{string, string}|null $soSe */
    public static function texto(string $codigo, int $limite, ?array $soSe = null): self
    {
        return new self($codigo, TipoDePergunta::Texto, limite: $limite, soSe: $soSe);
    }

    public static function numero(string $codigo, int $maximo): self
    {
        return new self($codigo, TipoDePergunta::Numero, limite: $maximo);
    }

    public static function escolha(string $codigo, string ...$opcoes): self
    {
        return new self($codigo, TipoDePergunta::Escolha, array_values($opcoes));
    }

    public static function varias(string $codigo, string ...$opcoes): self
    {
        return new self($codigo, TipoDePergunta::Varias, array_values($opcoes));
    }

    /** @return string|int|list<string>|null nulo quando ficou em branco */
    public function ler(mixed $resposta): string|int|array|null
    {
        if ($resposta === null || $resposta === [] || (is_string($resposta) && trim($resposta) === '')) {
            return null;
        }

        return match ($this->tipo) {
            TipoDePergunta::Texto => $this->lerTexto($resposta),
            TipoDePergunta::Numero => $this->lerNumero($resposta),
            TipoDePergunta::Escolha => $this->lerOpcao($resposta),
            TipoDePergunta::Varias => $this->lerVarias($resposta),
        };
    }

    private function lerTexto(mixed $resposta): ?string
    {
        if (! is_string($resposta)) {
            throw new EspecificacaoInvalida($this->codigo);
        }

        // Uma medida por linha continua separada das outras.
        $texto = Texto::emUmaLinha(preg_replace('/\s*\R\s*/u', '; ', trim($resposta)) ?? '');

        if (mb_strlen($texto) > $this->limite) {
            throw new EspecificacaoInvalida($this->codigo);
        }

        return $texto === '' ? null : $texto;
    }

    private function lerNumero(mixed $resposta): int
    {
        $numero = is_string($resposta) || is_int($resposta)
            ? filter_var($resposta, FILTER_VALIDATE_INT, ['options' => ['min_range' => 1, 'max_range' => $this->limite]])
            : false;

        return $numero === false ? throw new EspecificacaoInvalida($this->codigo) : $numero;
    }

    private function lerOpcao(mixed $resposta): string
    {
        return is_string($resposta) && in_array($resposta, $this->opcoes, true)
            ? $resposta
            : throw new EspecificacaoInvalida($this->codigo);
    }

    /** @return list<string> na ordem do formulário, sem repetir */
    private function lerVarias(mixed $resposta): array
    {
        if (! is_array($resposta)) {
            throw new EspecificacaoInvalida($this->codigo);
        }

        $marcadas = array_map($this->lerOpcao(...), $resposta);

        return array_values(array_filter($this->opcoes, fn (string $opcao): bool => in_array($opcao, $marcadas, true)));
    }
}
