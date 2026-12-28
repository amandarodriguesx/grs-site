import { createInertiaApp } from '@inertiajs/react';

// O plugin @inertiajs/vite encontra as páginas em ./pages e usa este mesmo arquivo no SSR.
void createInertiaApp({
    strictMode: true,
});
