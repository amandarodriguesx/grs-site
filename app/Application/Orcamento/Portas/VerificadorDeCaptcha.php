<?php

declare(strict_types=1);

namespace App\Application\Orcamento\Portas;

interface VerificadorDeCaptcha
{
    /** @throws CaptchaRecusado se não der para confirmar que é uma pessoa */
    public function verificar(?string $token, ?string $ip): void;
}
