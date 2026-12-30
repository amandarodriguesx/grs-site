<?php

declare(strict_types=1);

namespace App\Domain\Orcamento;

/** O que perguntar sobre cada serviço. Todas as perguntas são opcionais (ADR 0014). */
final class PerguntasDoServico
{
    /** @return list<Pergunta> um serviço sem perguntas próprias fica só com as da obra */
    public static function de(string $servico): array
    {
        return match ($servico) {
            'quadras' => [
                ...self::quantidadeEMedidas(),
                Pergunta::escolha('uso_da_quadra', 'futebol', 'mais-de-um-esporte'),
                Pergunta::varias('itens_da_quadra', 'grama-sintetica', 'alambrado', 'iluminacao', 'cobertura'),
                ...self::daObra(),
            ],
            'skate' => [
                ...self::quantidadeEMedidas(),
                Pergunta::varias('itens_da_pista', 'half-pipe', 'rampas', 'corrimaos', 'caixotes', 'nao-sei'),
                Pergunta::escolha('superficie', 'skatelite', 'chapa-resinada', 'quero-sugestao'),
                Pergunta::escolha('ambiente', 'coberto', 'aberto'),
                Pergunta::escolha('nivel', 'iniciantes', 'avancados', 'todos'),
                ...self::daObra(),
            ],
            'parkour' => [
                ...self::quantidadeEMedidas(),
                Pergunta::varias('itens_do_parkour', 'barras', 'muros-e-plataformas', 'piso-de-protecao', 'nao-sei'),
                Pergunta::escolha('ambiente', 'coberto', 'aberto'),
                Pergunta::escolha('publico', 'criancas', 'adultos', 'os-dois'),
                ...self::daObra(),
            ],
            'estruturas' => [
                Pergunta::escolha('tipo_de_estrutura', 'galpao', 'cobertura', 'mezanino', 'escada-ou-guarda-corpo', 'portao', 'outro'),
                Pergunta::texto('dimensoes', 100),
                Pergunta::escolha('projeto_de_engenharia', 'sim', 'nao'),
                Pergunta::escolha('fechamento', 'so-estrutura', 'com-telhado', 'telhado-e-laterais'),
                ...self::daObra(),
            ],
            // Peças avulsas: não há obra, montagem nem local.
            'laser' => [
                Pergunta::escolha('material', 'aco-carbono', 'inox', 'aluminio', 'nao-sei'),
                Pergunta::texto('espessura', 50),
                Pergunta::texto('tamanho_das_pecas', 300),
                Pergunta::numero('quantidade_de_pecas', 1_000_000),
                Pergunta::escolha('servico_na_chapa', 'corte', 'corte-e-dobra'),
                Pergunta::escolha('desenho_da_peca', 'sim', 'nao'),
                Pergunta::escolha('acabamento', 'sem-pintura', 'pintado'),
            ],
            default => self::daObra(),
        };
    }

    /** @return list<Pergunta> */
    private static function quantidadeEMedidas(): array
    {
        return [
            Pergunta::numero('quantidade', 99),
            Pergunta::texto('medidas_de_cada', 300),
        ];
    }

    /** @return list<Pergunta> */
    private static function daObra(): array
    {
        return [
            Pergunta::texto('local_da_obra', 200),
            Pergunta::escolha('situacao_do_local', 'terreno-vazio', 'com-piso-ou-base', 'estrutura-para-reformar'),
            Pergunta::texto('area_total', 100),
            Pergunta::escolha('escopo', 'so-material', 'material-e-montagem', 'pronto-com-pintura'),
            Pergunta::escolha('pintura', 'sem-pintura', 'uma-cor', 'com-detalhes'),
            Pergunta::texto('detalhes_da_pintura', 500, soSe: ['pintura', 'com-detalhes']),
        ];
    }
}
