<?php

declare(strict_types=1);

namespace App\Console\Commands;

use Illuminate\Console\Attributes\Description;
use Illuminate\Console\Attributes\Signature;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\File;
use UnexpectedValueException;

/** Assim o TypeScript acusa uma chave de texto que não existe. O português é a referência. */
#[Signature('grs:gerar-tipos-dos-textos {--check : Só confere se o arquivo está em dia}')]
#[Description('Gera os tipos TypeScript dos textos de lang/pt_BR')]
class GerarTiposDosTextos extends Command
{
    private const string ARQUIVO = 'js/types/textos.generated.ts';

    public function handle(): int
    {
        $grupos = [];

        foreach (array_filter(config()->array('grs.grupos_de_texto'), is_string(...)) as $grupo) {
            $grupos[$grupo] = __($grupo, [], 'pt_BR');
        }

        $conteudo = "// GERADO por grs:gerar-tipos-dos-textos a partir de lang/pt_BR. Não edite.\n"
            .'export type Textos = '.$this->tipo($grupos, 0).";\n";
        $arquivo = resource_path(self::ARQUIVO);

        if (! $this->option('check')) {
            File::put($arquivo, $conteudo);
            $this->components->info('Tipos dos textos gerados.');

            return self::SUCCESS;
        }

        if (! File::exists($arquivo) || File::get($arquivo) !== $conteudo) {
            $this->components->error('Os tipos dos textos estão desatualizados. Rode: sail npm run textos');

            return self::FAILURE;
        }

        $this->components->info('Tipos dos textos em dia.');

        return self::SUCCESS;
    }

    private function tipo(mixed $valor, int $nivel): string
    {
        if (is_string($valor)) {
            return 'string';
        }

        if (! is_array($valor) || $valor === [] || array_is_list($valor)) {
            throw new UnexpectedValueException('Cada grupo de texto precisa existir, e cada texto precisa de uma chave com nome.');
        }

        $recuo = str_repeat('    ', $nivel + 1);
        $linhas = '';

        foreach ($valor as $chave => $filho) {
            $nome = preg_match('/^[a-z_][a-z0-9_]*$/i', (string) $chave) === 1 ? $chave : "'{$chave}'";
            $linhas .= "{$recuo}{$nome}: {$this->tipo($filho, $nivel + 1)};\n";
        }

        return "{\n{$linhas}".str_repeat('    ', $nivel).'}';
    }
}
