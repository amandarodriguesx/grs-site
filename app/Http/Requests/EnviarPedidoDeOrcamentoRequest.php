<?php

declare(strict_types=1);

namespace App\Http\Requests;

use App\Application\Orcamento\EnviarPedidoDeOrcamento\DadosDoPedido;
use App\Domain\Compartilhado\Idioma;
use App\Domain\Orcamento\Cidade;
use App\Domain\Orcamento\DetalhesDaObra;
use App\Domain\Orcamento\Nome;
use App\Domain\Orcamento\PedidoDeOrcamento;
use App\Domain\Orcamento\PrazoDesejado;
use App\Http\Rules\WhatsAppValido;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Http\UploadedFile;
use Illuminate\Validation\Rule;

final class EnviarPedidoDeOrcamentoRequest extends FormRequest
{
    private const int TAMANHO_DA_FOTO_EM_KB = 8 * 1024;

    /** @return array<string, list<mixed>> */
    public function rules(): array
    {
        return [
            'servico' => ['required', 'string', 'max:50'],
            'cidade' => ['nullable', 'string', 'max:'.Cidade::LIMITE],
            'prazo' => ['nullable', Rule::enum(PrazoDesejado::class)],
            'medidas' => ['nullable', 'string', 'max:'.DetalhesDaObra::LIMITE_DAS_MEDIDAS],
            'descricao' => ['nullable', 'string', 'max:'.DetalhesDaObra::LIMITE_DA_DESCRICAO],
            'fotos' => ['nullable', 'array', 'max:'.PedidoDeOrcamento::MAXIMO_DE_FOTOS],
            // mimetypes olha o conteúdo do arquivo, não a extensão.
            'fotos.*' => ['file', 'mimetypes:image/jpeg,image/png,image/webp', 'max:'.self::TAMANHO_DA_FOTO_EM_KB],
            'nome' => ['required', 'string', 'max:'.Nome::LIMITE],
            'whatsapp' => ['required', 'string', new WhatsAppValido],
            'email' => ['nullable', 'string', 'email:filter', 'max:254'],
            'consentimento' => ['accepted'],
            'captcha' => ['nullable', 'string', 'max:2048'],
        ];
    }

    /** @return array<string, string> */
    public function messages(): array
    {
        $erro = fn (string $chave): string => (string) __("orcamento.erros.{$chave}");

        return [
            'servico.*' => $erro('servico'),
            'cidade.*' => $erro('cidade'),
            'prazo.*' => $erro('prazo'),
            'medidas.*' => $erro('medidas'),
            'descricao.*' => $erro('descricao'),
            'fotos.array' => $erro('foto'),
            'fotos.max' => $erro('fotos'),
            'fotos.*.*' => $erro('foto'),
            'nome.*' => $erro('nome'),
            'whatsapp.required' => $erro('whatsapp'),
            'whatsapp.string' => $erro('whatsapp'),
            'email.*' => $erro('email'),
            'consentimento.*' => $erro('consentimento'),
            'captcha.*' => $erro('captcha'),
        ];
    }

    public function paraDados(): DadosDoPedido
    {
        return new DadosDoPedido(
            servico: $this->string('servico')->value(),
            nome: $this->string('nome')->value(),
            whatsapp: $this->string('whatsapp')->value(),
            autorizouUsoDosDados: $this->boolean('consentimento'),
            idioma: Idioma::from(app()->getLocale()),
            recebidoEm: now()->toDateTimeImmutable(),
            email: $this->string('email')->value(),
            cidade: $this->string('cidade')->value(),
            prazo: $this->enum('prazo', PrazoDesejado::class),
            medidas: $this->string('medidas')->value(),
            descricao: $this->string('descricao')->value(),
            fotos: $this->arquivosDasFotos(),
            tokenDoCaptcha: $this->string('captcha')->value(),
            ip: $this->ip(),
        );
    }

    /** @return list<string> */
    private function arquivosDasFotos(): array
    {
        $fotos = $this->file('fotos');

        return array_values(array_map(
            fn (UploadedFile $foto): string => $foto->getPathname(),
            array_filter(is_array($fotos) ? $fotos : [], fn (mixed $foto): bool => $foto instanceof UploadedFile),
        ));
    }
}
