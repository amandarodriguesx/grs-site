import { useT } from '@/i18n/useT';
import { LayoutDoOrcamento } from '@/layouts/LayoutDoOrcamento';
import { Metadados } from '@/layouts/Metadados';
import { ApresentacaoDoOrcamento } from '@/sections/orcamento/ApresentacaoDoOrcamento';
import { PedidoDeOrcamento } from '@/sections/orcamento/PedidoDeOrcamento';
import type { FormularioDeOrcamento, PedidoEnviado } from '@/types/orcamento';

type Props = {
    formulario: FormularioDeOrcamento;
    enviado: PedidoEnviado | null;
    chaveDoCaptcha: string | null;
};

export default function Orcamento({ formulario, enviado, chaveDoCaptcha }: Props) {
    const t = useT();

    return (
        <LayoutDoOrcamento>
            <Metadados title={t('orcamento.meta.titulo')} description={t('orcamento.meta.descricao')} />
            <div className="mx-auto grid max-w-site grid-cols-1 items-start gap-8 px-4 py-8 lg:grid-cols-2 lg:gap-20 lg:px-12 lg:py-20">
                <ApresentacaoDoOrcamento />
                <PedidoDeOrcamento formulario={formulario} enviado={enviado} chaveDoCaptcha={chaveDoCaptcha} />
            </div>
        </LayoutDoOrcamento>
    );
}
