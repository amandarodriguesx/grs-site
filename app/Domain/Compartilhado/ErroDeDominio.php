<?php

declare(strict_types=1);

namespace App\Domain\Compartilhado;

use Throwable;

/**
 * Uma regra do negócio foi quebrada. A mensagem é para quem programa e nunca leva o dado digitado,
 * porque pode parar no log. O texto que o visitante lê vem de lang/.
 */
interface ErroDeDominio extends Throwable {}
