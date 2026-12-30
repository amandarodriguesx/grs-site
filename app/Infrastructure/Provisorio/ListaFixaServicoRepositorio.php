<?php

declare(strict_types=1);

namespace App\Infrastructure\Provisorio;

use App\Domain\Catalogo\Servico;
use App\Domain\Catalogo\ServicoRepositorio;
use App\Domain\Compartilhado\TextoTraduzido;

/** Os serviços de docs/08-conteudo.md, até o painel cadastrá-los na fase 2 (ADR 0011). */
final class ListaFixaServicoRepositorio implements ServicoRepositorio
{
    public function porCodigo(string $codigo): ?Servico
    {
        return array_find($this->todos(), fn (Servico $servico): bool => $servico->codigo === $codigo);
    }

    public function todos(): array
    {
        return [
            new Servico(
                codigo: 'quadras',
                tituloLinha1: new TextoTraduzido('Quadras de', 'Synthetic turf'),
                tituloLinha2: new TextoTraduzido('futebol sintético', 'football courts'),
                descricao: new TextoTraduzido(
                    'Projetos completos, do piso à cobertura, com alambrado e iluminação.',
                    'Complete projects, from the turf to the roof, with fencing and lighting.',
                ),
                descricaoDaFoto: new TextoTraduzido(
                    'Quadra de futebol society coberta, com grama sintética e refletores acesos',
                    'Covered synthetic turf football court with floodlights on',
                ),
                destaque: true,
            ),
            new Servico(
                codigo: 'skate',
                tituloLinha1: new TextoTraduzido('Pistas de', 'Skate'),
                tituloLinha2: new TextoTraduzido('skate', 'parks'),
                descricao: new TextoTraduzido(
                    'Estrutura metálica com chapa Skatelite ou resinada.',
                    'Steel structure with Skatelite or resin-coated panels.',
                ),
                descricaoDaFoto: new TextoTraduzido(
                    'Pista de skate com rampa half-pipe de estrutura metálica, iluminada à noite',
                    'Skate park with a steel-framed half-pipe, lit at night',
                ),
            ),
            new Servico(
                codigo: 'parkour',
                tituloLinha1: new TextoTraduzido('Academias de', 'Parkour'),
                tituloLinha2: new TextoTraduzido('parkour', 'gyms'),
                descricao: new TextoTraduzido(
                    'Superação e movimento num só lugar.',
                    'Challenge and movement in one place.',
                ),
                descricaoDaFoto: new TextoTraduzido(
                    'Estrutura de aço para parkour com atleta em silhueta no alto',
                    'Steel parkour structure with an athlete silhouetted at the top',
                ),
            ),
            new Servico(
                codigo: 'estruturas',
                tituloLinha1: new TextoTraduzido('Estruturas', 'Steel'),
                tituloLinha2: new TextoTraduzido('metálicas', 'structures'),
                descricao: new TextoTraduzido(
                    'Qualidade e resistência para o seu projeto.',
                    'Quality and strength for your project.',
                ),
                descricaoDaFoto: new TextoTraduzido(
                    'Galpão em estrutura metálica aparente com linha de luz laranja no beiral',
                    'Exposed steel frame warehouse with a line of orange light along the eaves',
                ),
            ),
            new Servico(
                codigo: 'laser',
                tituloLinha1: new TextoTraduzido('Corte a laser e', 'Laser cutting'),
                tituloLinha2: new TextoTraduzido('dobra de chapa', 'and sheet bending'),
                descricao: new TextoTraduzido(
                    'Precisão e acabamento em peças sob medida.',
                    'Precision and finish in custom-made parts.',
                ),
                descricaoDaFoto: new TextoTraduzido(
                    'Máquina de corte a laser cortando chapa de aço, com faíscas laranja',
                    'Laser cutting machine cutting a steel sheet, with orange sparks',
                ),
            ),
        ];
    }
}
