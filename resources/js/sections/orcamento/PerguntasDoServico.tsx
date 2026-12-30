import { ChevronDown } from 'lucide-react';
import { useId, useState } from 'react';
import { TextAreaField, TextField } from '@/components/ui/Field';
import { Icon } from '@/components/ui/Icon';
import { OptionGroup } from '@/components/ui/OptionGroup';
import { useT, useTextoDoCodigo } from '@/i18n/useT';
import { alternarOpcao, perguntaAparece } from '@/lib/orcamento';
import type { ErrosDoPedido, PerguntaDoServico, Respostas } from '@/types/orcamento';

type Props = {
    perguntas: PerguntaDoServico[];
    respostas: Respostas;
    erros: ErrosDoPedido;
    aoResponder: (respostas: Respostas) => void;
};

/** A partir deste tamanho, o texto ganha mais de uma linha. */
const TEXTO_LONGO = 300;

/** As perguntas próprias do serviço (ADR 0014), recolhidas para o formulário continuar curto. */
export function PerguntasDoServico({ perguntas, respostas, erros, aoResponder }: Props) {
    const t = useT();
    const texto = useTextoDoCodigo();
    const id = useId();
    const temErro = Object.keys(erros).some((campo) => campo.startsWith('especificacoes'));
    const [aberto, setAberto] = useState(Object.keys(respostas).length > 0);
    const visivel = aberto || temErro;

    if (perguntas.length === 0) {
        return null;
    }

    return (
        <div className="border border-line">
            <button
                type="button"
                aria-expanded={visivel}
                aria-controls={id}
                onClick={() => setAberto(!visivel)}
                className="flex min-h-14 w-full cursor-pointer items-center justify-between gap-3 px-5 py-3 text-left font-semibold transition-colors duration-150 hover:text-accent motion-reduce:transition-none"
            >
                {t('orcamento.mais_detalhes')}
                <span className={`text-accent transition-transform duration-150 motion-reduce:transition-none ${visivel ? 'rotate-180' : ''}`}>
                    <Icon icon={ChevronDown} />
                </span>
            </button>
            <div id={id} hidden={!visivel}>
                <div className="flex flex-col gap-5 border-t border-line p-5">
                    <p className="text-sm text-ink-muted">{t('orcamento.mais_detalhes_ajuda')}</p>
                    {perguntas
                        .filter((pergunta) => perguntaAparece(pergunta, respostas))
                        .map(({ codigo, tipo, opcoes, limite }) => {
                            const resposta = respostas[codigo] ?? '';
                            const responder = (nova: string | string[]) => aoResponder({ ...respostas, [codigo]: nova });
                            const comum = {
                                label: texto(`especificacoes.perguntas.${codigo}`, codigo),
                                error: erros[`especificacoes.${codigo}`],
                            };

                            if (tipo === 'escolha' || tipo === 'varias') {
                                const marcadas = [resposta].flat().filter((opcao) => opcao !== '');

                                return (
                                    <OptionGroup
                                        key={codigo}
                                        {...comum}
                                        options={opcoes.map((opcao) => ({
                                            value: opcao,
                                            label: texto(`especificacoes.opcoes.${codigo}.${opcao}`, opcao),
                                        }))}
                                        selected={marcadas}
                                        onToggle={(opcao) =>
                                            responder(
                                                tipo === 'varias' ? alternarOpcao(marcadas, opcao) : opcao === resposta ? '' : opcao,
                                            )
                                        }
                                    />
                                );
                            }

                            const campo = {
                                ...comum,
                                value: String(resposta),
                                onChange: ({ target }: { target: { value: string } }) => responder(target.value),
                            };

                            if (tipo === 'numero') {
                                return <TextField key={codigo} {...campo} type="number" inputMode="numeric" min={1} max={limite} />;
                            }

                            return limite >= TEXTO_LONGO ? (
                                <TextAreaField key={codigo} {...campo} rows={2} maxLength={limite} />
                            ) : (
                                <TextField key={codigo} {...campo} maxLength={limite} />
                            );
                        })}
                </div>
            </div>
        </div>
    );
}
