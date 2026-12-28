import '@inertiajs/core';
import type { Textos } from '@/types/textos.generated';
import type { IdiomaDaPagina } from '@/types/idioma';

declare module '@inertiajs/core' {
    export interface InertiaConfig {
        sharedPageProps: {
            name: string;
            idioma: IdiomaDaPagina;
            textos?: Partial<Textos>;
        };
    }
}
