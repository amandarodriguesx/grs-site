<?php

declare(strict_types=1);

namespace App\Domain\Orcamento;

use App\Domain\Compartilhado\Texto;

/** O passo 2 do formulário. Nada é obrigatório: quem ainda não sabe pode pedir mesmo assim. */
final readonly class DetalhesDaObra
{
    public const int LIMITE_DAS_MEDIDAS = 100;

    public const int LIMITE_DA_DESCRICAO = 2000;

    /** Nulo quando a pessoa deixou em branco. */
    public ?string $medidas;

    public ?string $descricao;

    public Especificacoes $especificacoes;

    public function __construct(
        public ?Cidade $cidade = null,
        public ?PrazoDesejado $prazo = null,
        string $medidas = '',
        string $descricao = '',
        ?Especificacoes $especificacoes = null,
    ) {
        $this->especificacoes = $especificacoes ?? Especificacoes::nenhuma();
        $this->medidas = self::opcional('medidas', Texto::emUmaLinha($medidas), self::LIMITE_DAS_MEDIDAS);
        $this->descricao = self::opcional('descricao', trim($descricao), self::LIMITE_DA_DESCRICAO);
    }

    private static function opcional(string $campo, string $texto, int $limite): ?string
    {
        if (mb_strlen($texto) > $limite) {
            throw new TextoLongoDemais($campo, $limite);
        }

        return $texto === '' ? null : $texto;
    }
}
