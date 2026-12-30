<?php

declare(strict_types=1);

namespace App\Domain\Orcamento;

/** Para quando a pessoa quer a obra. */
enum PrazoDesejado: string
{
    case OQuantoAntes = 'o-quanto-antes';
    case DeUmATresMeses = '1-a-3-meses';
    case MaisDeTresMeses = 'mais-de-3-meses';
    case SemData = 'sem-data';
}
