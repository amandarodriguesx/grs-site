<?php

declare(strict_types=1);

namespace App\Infrastructure\Notificacao;

use App\Domain\Catalogo\ServicoRepositorio;
use App\Domain\Compartilhado\Idioma;
use App\Domain\Orcamento\PerguntasDoServico;
use App\Domain\Orcamento\Telefone;
use App\Infrastructure\Armazenamento\DiscoPrivadoArmazenamentoDeFotos;
use App\Infrastructure\Persistencia\Eloquent\Models\PedidoDeOrcamentoModel;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Mail\Attachment;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Address;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

/**
 * Aviso para a GRS, sempre em português. Na fila vai só o código do pedido, nunca os dados da pessoa:
 * o SerializesModels busca o resto no banco na hora de enviar.
 */
final class NovoPedidoDeOrcamento extends Mailable implements ShouldQueue
{
    use SerializesModels;

    public int $tries = 3;

    /** @var list<int> segundos entre as tentativas */
    public array $backoff = [60, 300];

    /** Se o pedido foi apagado antes do envio, não há o que avisar. */
    public bool $deleteWhenMissingModels = true;

    public function __construct(public PedidoDeOrcamentoModel $pedido)
    {
        $this->locale(Idioma::Portugues->value);
    }

    public function envelope(): Envelope
    {
        return new Envelope(
            replyTo: $this->pedido->email === null ? [] : [new Address($this->pedido->email, $this->pedido->nome)],
            subject: __('emails.novo_pedido.assunto', ['servico' => $this->servico(), 'nome' => $this->pedido->nome]),
        );
    }

    public function content(): Content
    {
        $pedido = $this->pedido;

        return new Content(markdown: 'emails.novo-pedido', with: [
            'linhas' => array_filter([
                'servico' => $this->servico(),
                'cidade' => $pedido->cidade,
                'prazo' => $pedido->prazo === null ? null : __("emails.novo_pedido.prazos.{$pedido->prazo->value}"),
                'medidas' => $pedido->medidas,
                'nome' => $pedido->nome,
                'whatsapp' => (new Telefone("+{$pedido->whatsapp}"))->formatado(),
                'email' => $pedido->email,
                'idioma' => __("emails.novo_pedido.idiomas.{$pedido->idioma->value}"),
                'recebido_em' => $pedido->recebido_em->format('d/m/Y H:i'),
            ]),
            'especificacoes' => $this->especificacoes(),
            'descricao' => array_map(trim(...), preg_split('/\R/u', $pedido->descricao ?? '', -1, PREG_SPLIT_NO_EMPTY) ?: []),
            'totalDeFotos' => count($pedido->fotos),
            'linkDoWhatsApp' => "https://wa.me/{$pedido->whatsapp}",
        ]);
    }

    /** @return list<Attachment> */
    public function attachments(): array
    {
        return array_map(
            fn (string $caminho, int $indice): Attachment => Attachment::fromStorageDisk(DiscoPrivadoArmazenamentoDeFotos::DISCO, $caminho)
                ->as('foto-'.($indice + 1).'.jpg')
                ->withMime('image/jpeg'),
            $this->pedido->fotos,
            array_keys($this->pedido->fotos),
        );
    }

    /** @return array<string, string> pergunta e resposta, em português */
    private function especificacoes(): array
    {
        $linhas = [];

        // Na ordem do formulário: o banco não garante a ordem das chaves de um JSON.
        foreach (PerguntasDoServico::de($this->pedido->servico) as $pergunta) {
            $resposta = $this->pedido->especificacoes[$pergunta->codigo] ?? null;

            if ($resposta === null) {
                continue;
            }

            $textos = array_map(
                fn (string|int $valor): string => $pergunta->opcoes === []
                    ? (string) $valor
                    : (string) __("especificacoes.opcoes.{$pergunta->codigo}.{$valor}"),
                is_array($resposta) ? $resposta : [$resposta],
            );
            $linhas[(string) __("especificacoes.perguntas.{$pergunta->codigo}")] = implode(', ', $textos);
        }

        return $linhas;
    }

    private function servico(): string
    {
        $servico = app(ServicoRepositorio::class)->porCodigo($this->pedido->servico);

        return $servico === null
            ? $this->pedido->servico
            : $servico->tituloLinha1->em(Idioma::Portugues).' '.$servico->tituloLinha2->em(Idioma::Portugues);
    }
}
