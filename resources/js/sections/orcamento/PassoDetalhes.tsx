import { SelectField, TextAreaField, TextField } from '@/components/ui/Field';
import { PhotoField } from '@/components/ui/PhotoField';
import { useT, useTextoDoCodigo } from '@/i18n/useT';
import { FOTOS_ACEITAS, fotoServe } from '@/lib/orcamento';
import { PerguntasDoServico } from '@/sections/orcamento/PerguntasDoServico';
import type { PropsDoPasso } from '@/sections/orcamento/tipos';
import type { FormularioDeOrcamento } from '@/types/orcamento';
import { useState } from 'react';

export function PassoDetalhes({ formulario, dados, erros, mudar }: PropsDoPasso & { formulario: FormularioDeOrcamento }) {
    const t = useT();
    const texto = useTextoDoCodigo();
    const [erroDasFotos, setErroDasFotos] = useState('');
    const perguntas = formulario.servicos.find(({ codigo }) => codigo === dados.servico)?.perguntas ?? [];
    const erroDoServidor = Object.entries(erros).find(([campo]) => campo.split('.')[0] === 'fotos')?.[1];

    function adicionarFotos(novas: File[]) {
        const boas = novas.filter(fotoServe);
        const fotos = [...dados.fotos, ...boas];

        // Fica com as que servem e diz o que aconteceu com as outras.
        mudar({ fotos: fotos.slice(0, formulario.maximoDeFotos) });
        setErroDasFotos(
            boas.length < novas.length
                ? t('orcamento.erros.foto')
                : fotos.length > formulario.maximoDeFotos
                  ? t('orcamento.erros.fotos')
                  : '',
        );
    }

    return (
        <>
            <div className="grid gap-5 sm:grid-cols-2 sm:gap-4">
                <TextField
                    label={t('orcamento.campos.cidade')}
                    placeholder={t('orcamento.campos.cidade_exemplo')}
                    maxLength={100}
                    value={dados.cidade}
                    error={erros.cidade}
                    onChange={({ target }) => mudar({ cidade: target.value })}
                />
                <SelectField
                    label={t('orcamento.campos.prazo')}
                    value={dados.prazo}
                    error={erros.prazo}
                    onChange={({ target }) => mudar({ prazo: target.value })}
                >
                    <option value="">{t('orcamento.campos.selecione')}</option>
                    {formulario.prazos.map((prazo) => (
                        <option key={prazo} value={prazo}>
                            {texto(`orcamento.prazos.${prazo}`, prazo)}
                        </option>
                    ))}
                </SelectField>
            </div>
            <TextField
                label={t('orcamento.campos.medidas')}
                hint={t('orcamento.campos.se_souber')}
                placeholder={t('orcamento.campos.medidas_exemplo')}
                maxLength={100}
                value={dados.medidas}
                error={erros.medidas}
                onChange={({ target }) => mudar({ medidas: target.value })}
            />
            <TextAreaField
                label={t('orcamento.campos.descricao')}
                placeholder={t('orcamento.campos.descricao_exemplo')}
                maxLength={2000}
                value={dados.descricao}
                error={erros.descricao}
                onChange={({ target }) => mudar({ descricao: target.value })}
            />
            <PerguntasDoServico
                perguntas={perguntas}
                respostas={dados.especificacoes}
                erros={erros}
                aoResponder={(especificacoes) => mudar({ especificacoes })}
            />
            <PhotoField
                label={t('orcamento.campos.fotos')}
                hint={t('orcamento.campos.fotos_ajuda')}
                accept={FOTOS_ACEITAS}
                files={dados.fotos}
                removeLabel={(nome) => t('orcamento.campos.remover_foto', { nome })}
                error={erroDasFotos || erroDoServidor}
                onAdd={adicionarFotos}
                onRemove={(indice) => {
                    setErroDasFotos('');
                    mudar({ fotos: dados.fotos.filter((_, i) => i !== indice) });
                }}
            />
        </>
    );
}
