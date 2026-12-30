import { usePage } from '@inertiajs/react';
import { Check } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { ButtonLink } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { WhatsApp } from '@/components/ui/icones';
import { useT, useTextoDoCodigo } from '@/i18n/useT';
import { registrarEvento } from '@/lib/analytics';
import { linkDoWhatsApp } from '@/lib/whatsapp';
import { useRotas } from '@/sections/useRotas';
import type { PedidoEnviado } from '@/types/orcamento';

type Props = {
    enviado: PedidoEnviado;
    /** Do formulário que acabou de sair da tela. Ficam vazias se a página foi aberta de novo. */
    cidade: string;
    medidas: string;
};

export function PedidoRecebido({ enviado, cidade, medidas }: Props) {
    const { contato } = usePage().props;
    const t = useT();
    const texto = useTextoDoCodigo();
    const { inicio } = useRotas();
    const titulo = useRef<HTMLHeadingElement>(null);
    const servico = texto(`orcamento.servicos.${enviado.servico}.titulo`, enviado.servico);
    const mensagem = [
        t('orcamento.confirmacao.mensagem', { nome: enviado.nome }),
        t('orcamento.confirmacao.mensagem_servico', { valor: servico }),
        cidade.trim() && t('orcamento.confirmacao.mensagem_cidade', { valor: cidade.trim() }),
        medidas.trim() && t('orcamento.confirmacao.mensagem_medidas', { valor: medidas.trim() }),
    ]
        .filter(Boolean)
        .join('\n');

    useEffect(() => titulo.current?.focus(), []);

    return (
        <div className="flex flex-col items-start gap-5">
            <span className="flex size-14 items-center justify-center border-2 border-accent text-accent">
                <Icon icon={Check} />
            </span>
            <h2 ref={titulo} tabIndex={-1} className="display-xl outline-none">
                {t('orcamento.confirmacao.titulo')}
            </h2>
            <p className="text-ink-muted">
                {t('orcamento.confirmacao.texto', { nome: enviado.nome, servico: servico.toLowerCase() })}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
                <ButtonLink
                    href={linkDoWhatsApp(contato.whatsapp, mensagem)}
                    external
                    onClick={() => registrarEvento('whatsapp_clicado', { origem: 'confirmacao' })}
                >
                    <Icon icon={WhatsApp} size="sm" />
                    {t('orcamento.confirmacao.whatsapp')}
                </ButtonLink>
                <ButtonLink href={inicio} variant="outline">
                    {t('orcamento.voltar_ao_site')}
                </ButtonLink>
            </div>
        </div>
    );
}
