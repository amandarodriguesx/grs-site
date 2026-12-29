<?php

declare(strict_types=1);

namespace App\Domain\Portfolio;

/** As mesmas frentes dos serviços: os valores são os códigos de App\Domain\Catalogo\Servico. */
enum CategoriaDeProjeto: string
{
    case Quadras = 'quadras';
    case Skate = 'skate';
    case Parkour = 'parkour';
    case Estruturas = 'estruturas';
    case Laser = 'laser';
}
