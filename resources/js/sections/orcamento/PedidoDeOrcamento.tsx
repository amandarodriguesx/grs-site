import { useForm, usePage } from '@inertiajs/react';
import type { FormEvent } from 'react';
import { useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { Button } from '@/components/ui/Button';
import { Stepper } from '@/components/ui/Stepper';
import { useT } from '@/i18n/useT';
import { registrarEvento } from '@/lib/analytics';
import { passoDoErro, temDDD } from '@/lib/orcamento';
import { PassoContato } from '@/sections/orcamento/PassoContato';
import { PassoDetalhes } from '@/sections/orcamento/PassoDetalhes';
import { PassoServico } from '@/sections/orcamento/PassoServico';
import { PedidoRecebido } from '@/sections/orcamento/PedidoRecebido';
import { useRotas } from '@/sections/useRotas';
import type { DadosDoPedido, ErrosDoPedido, FormularioDeOrcamento, PedidoEnviado } from '@/types/orcamento';

type Props = {
    formulario: FormularioDeOrcamento;
    enviado: PedidoEnviado | null;
    chaveDoCaptcha: string | null;
};

const PASSOS = ['servico', 'detalhes', 'contato'] as const;

export function PedidoDeOrcamento({ formulario, enviado, chaveDoCaptcha }: Props) {
    const { idioma } = usePage().props;
    const t = useT();
    const { orcamento } = useRotas();
    const elemento = useRef<HTMLFormElement>(null);
    const titulo = useRef<HTMLHeadingElement>(null);
    const [passo, setPasso] = useState(1);
    // Cada código do captcha vale um envio: mudar o número pede outro.
    const [tentativa, setTentativa] = useState(0);
    const form = useForm<DadosDoPedido>({
        servico: formulario.servicoMarcado ?? '',
        cidade: '',
        prazo: '',
        medidas: '',
        descricao: '',
        especificacoes: {},
        fotos: [],
        nome: '',
        whatsapp: '',
        email: '',
        consentimento: false,
        captcha: '',
    });
    const dados = form.data;
    const erros: ErrosDoPedido = form.errors;

    if (enviado) {
        return (
            <Painel>
                <PedidoRecebido enviado={enviado} cidade={dados.cidade} medidas={dados.medidas} />
            </Painel>
        );
    }

    /** Quem usa teclado ou leitor de tela começa no título do passo novo, ou no campo com erro. */
    function irPara(novo: number) {
        flushSync(() => setPasso(novo));
        const comErro = elemento.current?.querySelector<HTMLElement>('[aria-invalid=true]');
        (comErro ?? titulo.current)?.focus();
    }

    function mudar(mudancas: Partial<DadosDoPedido>) {
        form.setData((atual) => ({ ...atual, ...mudancas }));

        // O erro some assim que a pessoa mexe no campo, inclusive "fotos.0" e "especificacoes.pintura".
        const campos = Object.keys(mudancas);
        const resolvidos = Object.keys(form.errors).filter(
            (chave) => chave === 'envio' || campos.includes(chave.split('.')[0] ?? ''),
        );

        if (resolvidos.length > 0) {
            form.clearErrors(...(resolvidos as (keyof DadosDoPedido)[]));
        }
    }

    function conferir(): Partial<Record<keyof DadosDoPedido, string>> {
        if (passo === 1) {
            return dados.servico ? {} : { servico: t('orcamento.erros.servico') };
        }

        if (passo === 2) {
            return {};
        }

        return {
            ...(!dados.nome.trim() && { nome: t('orcamento.erros.nome') }),
            ...(!temDDD(dados.whatsapp) && { whatsapp: t('orcamento.erros.whatsapp') }),
            ...(!dados.consentimento && { consentimento: t('orcamento.erros.consentimento') }),
            ...(chaveDoCaptcha && !dados.captcha && { captcha: t('orcamento.erros.captcha') }),
        };
    }

    function avancar(evento: FormEvent) {
        evento.preventDefault();

        if (form.processing) {
            return;
        }

        const faltando = conferir();

        if (Object.keys(faltando).length > 0) {
            flushSync(() => {
                form.clearErrors();
                form.setError(faltando as Record<keyof DadosDoPedido, string>);
            });
            irPara(passo);

            return;
        }

        if (passo < PASSOS.length) {
            irPara(passo + 1);

            return;
        }

        form.post(orcamento, {
            preserveScroll: 'errors',
            onSuccess: () => registrarEvento('pedido_enviado', { servico: dados.servico }),
            onError: (recebidos) => {
                form.setData('captcha', '');
                setTentativa((atual) => atual + 1);
                irPara(passoDoErro(recebidos));
            },
        });
    }

    const nome = PASSOS[passo - 1] ?? 'servico';
    const props = { dados, erros, mudar };

    return (
        <Painel>
            <form ref={elemento} onSubmit={avancar} noValidate className="flex flex-col gap-7">
                <Stepper
                    current={passo}
                    total={PASSOS.length}
                    label={t('orcamento.passo', { n: passo, nome: t(`orcamento.passos.${nome}.nome`) })}
                />
                <div className="flex flex-col gap-5">
                    <h2 ref={titulo} tabIndex={-1} className="title outline-none">
                        {t(`orcamento.passos.${nome}.titulo`)}
                    </h2>
                    {passo === 1 && <PassoServico servicos={formulario.servicos} {...props} />}
                    {passo === 2 && <PassoDetalhes formulario={formulario} {...props} />}
                    {passo === 3 && (
                        <PassoContato
                            captcha={chaveDoCaptcha && { chave: chaveDoCaptcha, idioma: idioma.atual, tentativa }}
                            {...props}
                        />
                    )}
                </div>
                <div className="flex flex-wrap justify-between gap-3 border-t border-line pt-6">
                    {passo > 1 && (
                        <Button variant="secondary" onClick={() => irPara(passo - 1)}>
                            <span aria-hidden="true">←</span>
                            {t('orcamento.voltar')}
                        </Button>
                    )}
                    <span className="ml-auto">
                        <Button type="submit" arrow aria-disabled={form.processing}>
                            {form.processing
                                ? t('orcamento.enviando')
                                : t(passo === PASSOS.length ? 'orcamento.enviar' : 'orcamento.continuar')}
                        </Button>
                    </span>
                </div>
            </form>
        </Painel>
    );
}

function Painel({ children }: { children: React.ReactNode }) {
    return <div className="rounded-b-md border-t-3 border-accent bg-surface p-6 shadow-glow-soft lg:p-10">{children}</div>;
}
