import { ServiceOption } from '@/components/ui/ServiceOption';
import { useT, useTextoDoCodigo } from '@/i18n/useT';
import type { PropsDoPasso } from '@/sections/orcamento/tipos';
import type { ServicoDoFormulario } from '@/types/orcamento';

export function PassoServico({ servicos, dados, erros, mudar }: PropsDoPasso & { servicos: ServicoDoFormulario[] }) {
    const t = useT();
    const texto = useTextoDoCodigo();

    return (
        <>
            <div role="group" aria-label={t('orcamento.passos.servico.titulo')} className="grid gap-3 sm:grid-cols-2">
                {servicos.map(({ codigo, titulo, descricao }, indice) => (
                    <ServiceOption
                        key={codigo}
                        number={String(indice + 1).padStart(2, '0')}
                        title={texto(`orcamento.servicos.${codigo}.titulo`, titulo)}
                        description={texto(`orcamento.servicos.${codigo}.descricao`, descricao)}
                        selected={dados.servico === codigo}
                        onSelect={() => mudar({ servico: codigo })}
                    />
                ))}
            </div>
            {erros.servico && (
                <p role="alert" className="body-sm text-danger">
                    {erros.servico}
                </p>
            )}
        </>
    );
}
