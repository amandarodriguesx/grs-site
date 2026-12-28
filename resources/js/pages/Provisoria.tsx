import { Head } from '@inertiajs/react';
import { Button } from '@/components/ui/Button';

type Props = {
    name: string;
    textos: {
        titulo_linha_1: string;
        titulo_linha_2: string;
        botao: string;
    };
};

/** Página provisória da fase 0b: prova tokens, fontes e SSR. A Home da fase 1 a substitui. */
export default function Provisoria({ name, textos }: Props) {
    return (
        <>
            <Head title={name} />
            <main className="mx-auto flex min-h-screen max-w-site flex-col items-start justify-center gap-6 px-4 lg:px-12">
                <img src="/brand/grs-wordmark.svg" alt={name} width={1957} height={606} className="h-7 w-auto lg:h-9" />
                <h1 className="display-xl">
                    {textos.titulo_linha_1}
                    <span className="block text-accent">{textos.titulo_linha_2}</span>
                </h1>
                <Button>{textos.botao}</Button>
            </main>
        </>
    );
}
