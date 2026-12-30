<?php

declare(strict_types=1);

namespace App\Http\Erros;

use App\Application\Orcamento\Portas\CaptchaRecusado;
use App\Domain\Compartilhado\EmailInvalido;
use App\Domain\Compartilhado\ErroDeDominio;
use App\Domain\Orcamento\CidadeInvalida;
use App\Domain\Orcamento\ConsentimentoAusente;
use App\Domain\Orcamento\EspecificacaoInvalida;
use App\Domain\Orcamento\FotoInvalida;
use App\Domain\Orcamento\MuitasFotos;
use App\Domain\Orcamento\NomeInvalido;
use App\Domain\Orcamento\ServicoDesconhecido;
use App\Domain\Orcamento\TelefoneInvalido;
use App\Domain\Orcamento\TextoLongoDemais;
use Illuminate\Validation\ValidationException;
use Throwable;

/** Transforma um erro do domínio na mensagem ao lado do campo certo. */
final class ErroNoFormulario
{
    /** Um erro sem campo volta como está e segue o caminho normal: log e página de erro. */
    public static function de(ErroDeDominio $erro): Throwable
    {
        [$campo, $texto] = match (true) {
            $erro instanceof ServicoDesconhecido => ['servico', 'servico'],
            $erro instanceof CidadeInvalida => ['cidade', 'cidade'],
            $erro instanceof TextoLongoDemais => [$erro->campo, $erro->campo],
            $erro instanceof EspecificacaoInvalida => ["especificacoes.{$erro->pergunta}", 'especificacao'],
            $erro instanceof MuitasFotos => ['fotos', 'fotos'],
            $erro instanceof FotoInvalida => ['fotos', 'foto'],
            $erro instanceof NomeInvalido => ['nome', 'nome'],
            $erro instanceof TelefoneInvalido => ['whatsapp', 'whatsapp'],
            $erro instanceof EmailInvalido => ['email', 'email'],
            $erro instanceof ConsentimentoAusente => ['consentimento', 'consentimento'],
            $erro instanceof CaptchaRecusado => ['captcha', 'captcha'],
            default => [null, null],
        };

        return $campo === null
            ? $erro
            : ValidationException::withMessages([$campo => (string) __("orcamento.erros.{$texto}")]);
    }
}
