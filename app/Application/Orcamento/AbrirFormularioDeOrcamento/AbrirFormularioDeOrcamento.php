<?php

declare(strict_types=1);

namespace App\Application\Orcamento\AbrirFormularioDeOrcamento;

use App\Domain\Catalogo\Servico;
use App\Domain\Catalogo\ServicoRepositorio;
use App\Domain\Compartilhado\Idioma;
use App\Domain\Orcamento\PedidoDeOrcamento;
use App\Domain\Orcamento\Pergunta;
use App\Domain\Orcamento\PerguntasDoServico;
use App\Domain\Orcamento\PrazoDesejado;

final readonly class AbrirFormularioDeOrcamento
{
    public function __construct(private ServicoRepositorio $servicos) {}

    /** @param string $servico o do endereço (?servico=); um código que não existe é ignorado */
    public function executar(Idioma $idioma, string $servico = ''): FormularioDeOrcamento
    {
        return new FormularioDeOrcamento(
            servicos: array_map(fn (Servico $servico): ServicoDoFormulario => new ServicoDoFormulario(
                codigo: $servico->codigo,
                titulo: $servico->tituloLinha1->em($idioma).' '.$servico->tituloLinha2->em($idioma),
                descricao: $servico->descricao->em($idioma),
                perguntas: array_map(fn (Pergunta $pergunta): PerguntaDoFormulario => new PerguntaDoFormulario(
                    codigo: $pergunta->codigo,
                    tipo: $pergunta->tipo->value,
                    opcoes: $pergunta->opcoes,
                    limite: $pergunta->limite,
                    soSe: $pergunta->soSe,
                ), PerguntasDoServico::de($servico->codigo)),
            ), $this->servicos->todos()),
            servicoMarcado: $this->servicos->porCodigo($servico)?->codigo,
            prazos: array_column(PrazoDesejado::cases(), 'value'),
            maximoDeFotos: PedidoDeOrcamento::MAXIMO_DE_FOTOS,
        );
    }
}
