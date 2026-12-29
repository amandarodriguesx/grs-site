<?php

declare(strict_types=1);

namespace App\Domain\Portfolio;

interface ProjetoRepositorio
{
    /** @return list<Projeto> as obras da home, na ordem em que aparecem */
    public function emDestaque(): array;
}
