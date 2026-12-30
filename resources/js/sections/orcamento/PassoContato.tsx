import { usePage } from '@inertiajs/react';
import { ButtonLink } from '@/components/ui/Button';
import { Captcha } from '@/components/ui/Captcha';
import { CheckboxField, TextField } from '@/components/ui/Field';
import { useT } from '@/i18n/useT';
import { registrarEvento } from '@/lib/analytics';
import { linkDoWhatsApp } from '@/lib/whatsapp';
import type { PropsDoPasso } from '@/sections/orcamento/tipos';
import { useRotas } from '@/sections/useRotas';

type Props = PropsDoPasso & {
    captcha: '' | null | { chave: string; idioma: string; tentativa: number };
};

export function PassoContato({ dados, erros, mudar, captcha }: Props) {
    const { contato } = usePage().props;
    const t = useT();
    const { privacidade } = useRotas();
    const erroDoEnvio = erros.envio ?? erros.captcha;

    return (
        <>
            <TextField
                label={t('orcamento.campos.nome')}
                autoComplete="name"
                maxLength={100}
                value={dados.nome}
                error={erros.nome}
                onChange={({ target }) => mudar({ nome: target.value })}
            />
            <div className="grid gap-5 sm:grid-cols-2 sm:gap-4">
                <TextField
                    label={t('orcamento.campos.whatsapp')}
                    type="tel"
                    autoComplete="tel"
                    placeholder={t('orcamento.campos.exemplo_whatsapp')}
                    value={dados.whatsapp}
                    error={erros.whatsapp}
                    onChange={({ target }) => mudar({ whatsapp: target.value })}
                />
                <TextField
                    label={t('orcamento.campos.email')}
                    hint={t('orcamento.campos.opcional')}
                    type="email"
                    autoComplete="email"
                    placeholder={t('orcamento.campos.exemplo_email')}
                    value={dados.email}
                    error={erros.email}
                    onChange={({ target }) => mudar({ email: target.value })}
                />
            </div>
            <CheckboxField
                label={
                    <>
                        {t('orcamento.campos.consentimento')}{' '}
                        {/* Em outra aba, para não perder o que já foi preenchido. */}
                        <a href={privacidade} target="_blank" rel="noopener" className="text-ink underline hover:text-accent">
                            {t('layout.footer.privacidade').toLowerCase()}
                        </a>
                        .
                    </>
                }
                checked={dados.consentimento}
                error={erros.consentimento}
                onChange={({ target }) => mudar({ consentimento: target.checked })}
            />
            {captcha && (
                <Captcha
                    key={captcha.tentativa}
                    siteKey={captcha.chave}
                    language={captcha.idioma}
                    onToken={(token) => mudar({ captcha: token })}
                />
            )}
            {erroDoEnvio && (
                <div className="flex flex-col items-start gap-4 border-l-2 border-danger pl-4">
                    <p role="alert" className="body-sm text-danger">
                        {erroDoEnvio}
                    </p>
                    {/* As mensagens mandam falar no WhatsApp, e no celular esta página não tem outro link. */}
                    <ButtonLink
                        href={linkDoWhatsApp(contato.whatsapp)}
                        variant="outline"
                        external
                        onClick={() => registrarEvento('whatsapp_clicado', { origem: 'orcamento' })}
                    >
                        {t('layout.cta.whatsapp')}
                    </ButtonLink>
                </div>
            )}
        </>
    );
}
