<?php

declare(strict_types=1);

namespace App\Infrastructure\Armazenamento;

use App\Domain\Orcamento\FotoInvalida;
use GdImage;

/**
 * Lê a foto e grava outra do zero, em JPG: gira para a posição certa, reduz e deixa para trás os
 * metadados (como o GPS) e qualquer coisa escondida no arquivo (ADR 0013).
 */
final class RegravadorDeFoto
{
    /** Largura e altura cabem neste lado. */
    public const int LADO_MAXIMO = 2000;

    /** Um arquivo pequeno pode virar uma imagem enorme na memória. Cabe a foto de 48 MP dos celulares. */
    public const int PIXELS_MAXIMOS = 50_000_000;

    private const int QUALIDADE = 82;

    /** @return string o conteúdo do novo JPG */
    public function regravar(string $arquivo): string
    {
        // Pelo conteúdo, nunca pela extensão. O @ é porque o GD avisa sobre arquivo corrompido com um warning.
        $dados = @getimagesize($arquivo);

        if ($dados === false || $dados[0] < 1 || $dados[1] < 1 || $dados[0] * $dados[1] > self::PIXELS_MAXIMOS) {
            throw new FotoInvalida;
        }

        $original = match ($dados[2]) {
            IMAGETYPE_JPEG => @imagecreatefromjpeg($arquivo),
            IMAGETYPE_PNG => @imagecreatefrompng($arquivo),
            IMAGETYPE_WEBP => @imagecreatefromwebp($arquivo),
            default => false,
        };

        if ($original === false) {
            throw new FotoInvalida;
        }

        // Reduz antes de girar, para girar a imagem menor.
        $reduzida = $this->reduzir($original);
        $girada = $dados[2] === IMAGETYPE_JPEG ? $this->endireitar($reduzida, $this->orientacao($arquivo)) : $reduzida;

        ob_start();
        $gravou = imagejpeg($girada, null, self::QUALIDADE);
        $conteudo = ob_get_clean();

        if (! $gravou || $conteudo === false || $conteudo === '') {
            throw new FotoInvalida;
        }

        return $conteudo;
    }

    private function reduzir(GdImage $original): GdImage
    {
        $largura = imagesx($original);
        $altura = imagesy($original);
        $escala = min(1, self::LADO_MAXIMO / max($largura, $altura));
        $novaLargura = max(1, (int) round($largura * $escala));
        $novaAltura = max(1, (int) round($altura * $escala));

        $nova = imagecreatetruecolor($novaLargura, $novaAltura);

        if ($nova === false) {
            throw new FotoInvalida;
        }

        // JPG não tem transparência: o que era transparente fica branco.
        imagefill($nova, 0, 0, (int) imagecolorallocate($nova, 255, 255, 255));
        imagecopyresampled($nova, $original, 0, 0, 0, 0, $novaLargura, $novaAltura, $largura, $altura);

        return $nova;
    }

    private function orientacao(string $arquivo): int
    {
        $exif = @exif_read_data($arquivo);
        $orientacao = is_array($exif) ? ($exif['Orientation'] ?? 1) : 1;

        return is_int($orientacao) ? $orientacao : 1;
    }

    /** As oito posições do EXIF. O imagerotate gira no sentido anti-horário. */
    private function endireitar(GdImage $foto, int $orientacao): GdImage
    {
        $girada = match ($orientacao) {
            3 => imagerotate($foto, 180, 0),
            5, 6 => imagerotate($foto, 270, 0),
            7, 8 => imagerotate($foto, 90, 0),
            default => $foto,
        };

        if ($girada === false) {
            throw new FotoInvalida;
        }

        match ($orientacao) {
            2, 5, 7 => imageflip($girada, IMG_FLIP_HORIZONTAL),
            4 => imageflip($girada, IMG_FLIP_VERTICAL),
            default => null,
        };

        return $girada;
    }
}
