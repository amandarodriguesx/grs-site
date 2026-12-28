import '@inertiajs/core';
import type { Textos } from '@/types/textos.generated';
import type { Contato } from '@/types/contato';
import type { IdiomaDaPagina } from '@/types/idioma';

declare module '@inertiajs/core' {
    export interface InertiaConfig {
        sharedPageProps: {
            name: string;
            contato: Contato;
            idioma: IdiomaDaPagina;
            textos?: Partial<Textos>;
        };
    }
}
