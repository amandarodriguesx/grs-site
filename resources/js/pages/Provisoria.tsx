import { usePage } from '@inertiajs/react';
import { Button } from '@/components/ui/Button';
import { useT } from '@/i18n/useT';
import { Metadados } from '@/layouts/Metadados';

/** Página provisória da fase 0b: prova tokens, fontes, idiomas e SSR. A Home a substitui na etapa 5. */
export default function Provisoria() {
    const { name } = usePage().props;
    const t = useT();

    return (
        <>
            <Metadados title={name} />
            <main className="mx-auto flex min-h-screen max-w-site flex-col items-start justify-center gap-6 px-4 lg:px-12">
                <img src="/brand/grs-wordmark.svg" alt={name} width={1957} height={606} className="h-7 w-auto lg:h-9" />
                <h1 className="display-xl">
                    {t('provisoria.titulo_linha_1')}
                    <span className="block text-accent">{t('provisoria.titulo_linha_2')}</span>
                </h1>
                <Button>{t('provisoria.botao')}</Button>
            </main>
        </>
    );
}
