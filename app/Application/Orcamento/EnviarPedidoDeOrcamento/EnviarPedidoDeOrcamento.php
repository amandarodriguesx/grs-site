<?php

declare(strict_types=1);

namespace App\Application\Orcamento\EnviarPedidoDeOrcamento;

use App\Application\Orcamento\Portas\ArmazenamentoDeFotos;
use App\Application\Orcamento\Portas\NotificadorDePedido;
use App\Application\Orcamento\Portas\VerificadorDeCaptcha;
use App\Domain\Catalogo\ServicoRepositorio;
use App\Domain\Compartilhado\Email;
use App\Domain\Orcamento\Cidade;
use App\Domain\Orcamento\Contato;
use App\Domain\Orcamento\DetalhesDaObra;
use App\Domain\Orcamento\Especificacoes;
use App\Domain\Orcamento\Nome;
use App\Domain\Orcamento\PedidoDeOrcamento;
use App\Domain\Orcamento\PedidoDeOrcamentoRepositorio;
use App\Domain\Orcamento\ServicoDesconhecido;
use App\Domain\Orcamento\Telefone;
use Throwable;

final readonly class EnviarPedidoDeOrcamento
{
    public function __construct(
        private VerificadorDeCaptcha $captcha,
        private ServicoRepositorio $servicos,
        private ArmazenamentoDeFotos $fotos,
        private PedidoDeOrcamentoRepositorio $pedidos,
        private NotificadorDePedido $notificador,
    ) {}

    public function executar(DadosDoPedido $dados): PedidoEnviado
    {
        // Antes de qualquer gravação.
        $this->captcha->verificar($dados->tokenDoCaptcha, $dados->ip);

        $pedido = $this->guardar($this->montar($dados), $dados->fotos);

        $this->notificador->avisarGrs($pedido);

        return new PedidoEnviado($pedido->id, $pedido->contato->nome->primeiro(), $pedido->servico);
    }

    private function montar(DadosDoPedido $dados): PedidoDeOrcamento
    {
        $servico = $this->servicos->porCodigo($dados->servico) ?? throw new ServicoDesconhecido;

        return PedidoDeOrcamento::novo(
            id: $this->pedidos->proximoId(),
            servico: $servico,
            detalhes: new DetalhesDaObra(
                cidade: trim($dados->cidade) === '' ? null : new Cidade($dados->cidade),
                prazo: $dados->prazo,
                medidas: $dados->medidas,
                descricao: $dados->descricao,
                especificacoes: Especificacoes::para($servico->codigo, $dados->especificacoes),
            ),
            contato: new Contato(
                nome: new Nome($dados->nome),
                whatsapp: new Telefone($dados->whatsapp),
                email: trim($dados->email) === '' ? null : new Email($dados->email),
            ),
            idioma: $dados->idioma,
            autorizouUsoDosDados: $dados->autorizouUsoDosDados,
            agora: $dados->recebidoEm,
        );
    }

    /**
     * Se algo falhar no meio, nenhuma foto fica guardada sem um pedido.
     *
     * @param  list<string>  $arquivos
     */
    private function guardar(PedidoDeOrcamento $pedido, array $arquivos): PedidoDeOrcamento
    {
        try {
            $completo = $pedido->comFotos($arquivos === [] ? [] : $this->fotos->guardar($pedido->id, $arquivos));
            $this->pedidos->salvar($completo);

            return $completo;
        } catch (Throwable $erro) {
            $this->fotos->apagar($pedido->id);

            throw $erro;
        }
    }
}
