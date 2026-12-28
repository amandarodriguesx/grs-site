import { createInertiaApp } from '@inertiajs/react';

// O nonce libera, na CSP, os estilos que o Inertia cria no navegador. No SSR não há documento.
const nonce =
    typeof document === 'undefined'
        ? undefined
        : document.querySelector<HTMLMetaElement>('meta[property="csp-nonce"]')?.nonce;

// O plugin @inertiajs/vite encontra as páginas em ./pages e usa este mesmo arquivo no SSR.
void createInertiaApp({
    strictMode: true,
    nonce,
});
