<?php

declare(strict_types=1);

use App\Domain\Orcamento\FotoInvalida;
use App\Infrastructure\Armazenamento\RegravadorDeFoto;
use Illuminate\Http\UploadedFile;

/** Uma foto de 60 x 30 com o canto de cima à esquerda vermelho e um bloco EXIF com a posição e um texto. */
function fotoComExif(int $orientacao): UploadedFile
{
    $foto = imagecreatetruecolor(60, 30);
    imagefill($foto, 0, 0, (int) imagecolorallocate($foto, 0, 0, 255));
    imagefilledrectangle($foto, 0, 0, 19, 9, (int) imagecolorallocate($foto, 255, 0, 0));
    ob_start();
    imagejpeg($foto, null, 100);
    $jpg = (string) ob_get_clean();

    $segredo = "GPS-SECRETO\0";
    $tiff = 'II'.pack('vVv', 42, 8, 2)
        .pack('vvVvv', 0x0112, 3, 1, $orientacao, 0)
        .pack('vvVV', 0x010E, 2, strlen($segredo), 38)
        .pack('V', 0).$segredo;
    $exif = "Exif\0\0".$tiff;

    return UploadedFile::fake()->createWithContent('foto.jpg', substr($jpg, 0, 2)."\xFF\xE1".pack('n', strlen($exif) + 2).$exif.substr($jpg, 2));
}

/** @return array{int, int, string} largura, altura e o canto onde está o vermelho */
function lerFoto(string $conteudo): array
{
    $foto = imagecreatefromstring($conteudo);
    assert_foto($foto);
    [$largura, $altura] = [imagesx($foto), imagesy($foto)];
    $cantos = [
        'cima-esquerda' => [3, 3],
        'cima-direita' => [$largura - 4, 3],
        'baixo-esquerda' => [3, $altura - 4],
        'baixo-direita' => [$largura - 4, $altura - 4],
    ];
    $vermelho = array_find_key($cantos, fn (array $ponto): bool => ((int) imagecolorat($foto, ...$ponto) >> 16 & 0xFF) > 128);

    return [$largura, $altura, (string) $vermelho];
}

/** @phpstan-assert GdImage $foto */
function assert_foto(mixed $foto): void
{
    expect($foto)->toBeInstanceOf(GdImage::class);
}

test('a foto sai na posição certa nas oito orientações do EXIF', function (int $orientacao, int $largura, int $altura, string $canto): void {
    // O arquivo temporário some junto com o objeto.
    $foto = fotoComExif($orientacao);

    expect(lerFoto((new RegravadorDeFoto)->regravar($foto->getPathname())))->toBe([$largura, $altura, $canto]);
})->with([
    [1, 60, 30, 'cima-esquerda'],
    [2, 60, 30, 'cima-direita'],
    [3, 60, 30, 'baixo-direita'],
    [4, 60, 30, 'baixo-esquerda'],
    [5, 30, 60, 'cima-esquerda'],
    [6, 30, 60, 'cima-direita'],
    [7, 30, 60, 'baixo-direita'],
    [8, 30, 60, 'baixo-esquerda'],
]);

test('os metadados não passam para a foto guardada', function (): void {
    $foto = fotoComExif(1);
    $arquivo = $foto->getPathname();

    expect((string) file_get_contents($arquivo))->toContain('GPS-SECRETO')
        ->and((new RegravadorDeFoto)->regravar($arquivo))->not->toContain('GPS-SECRETO')
        ->and((new RegravadorDeFoto)->regravar($arquivo))->not->toContain('Exif');
});

test('a foto grande é reduzida sem deformar, e a pequena fica do mesmo tamanho', function (int $largura, int $altura, array $esperado): void {
    $foto = UploadedFile::fake()->image('foto.png', $largura, $altura);

    expect(array_slice((array) getimagesizefromstring((new RegravadorDeFoto)->regravar($foto->getPathname())), 0, 3))
        ->toBe([...$esperado, IMAGETYPE_JPEG]);
})->with([
    'deitada' => [3000, 1500, [2000, 1000]],
    'em pé' => [1000, 4000, [500, 2000]],
    'pequena' => [300, 200, [300, 200]],
]);

test('imagem com pixels demais é recusada antes de ser aberta', function (): void {
    // Só o cabeçalho de um PNG de 20.000 x 20.000: poucos bytes que virariam mais de 1 GB na memória.
    $ihdr = 'IHDR'.pack('NNCCCCC', 20000, 20000, 8, 2, 0, 0, 0);
    $png = "\x89PNG\r\n\x1a\n".pack('N', 13).$ihdr.pack('N', crc32($ihdr));

    $foto = UploadedFile::fake()->createWithContent('foto.png', $png);

    expect(getimagesize($foto->getPathname()))->toMatchArray([20000, 20000])
        ->and(fn (): string => (new RegravadorDeFoto)->regravar($foto->getPathname()))
        ->toThrow(FotoInvalida::class);
});
