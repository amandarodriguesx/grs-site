import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

// Separado do vite.config.ts: os testes não precisam do Laravel nem do Wayfinder.
// Nos testes as fotos não são geradas: cada import com `as=picture` vira uma foto falsa.
const fotosFalsas = {
    name: 'fotos-falsas',
    enforce: 'pre' as const,
    load(id: string) {
        const nome = /([^/]+)\?.*as=picture/.exec(id)?.[1];

        return nome && `export default { sources: { avif: '/${nome}.avif 640w' }, img: { src: '/${nome}', w: 1200, h: 900 } }`;
    },
};

export default defineConfig({
    plugins: [react(), fotosFalsas],
    resolve: { alias: { '@': fileURLToPath(new URL('./resources/js', import.meta.url)) } },
    test: { environment: 'jsdom', include: ['resources/js/**/*.test.{ts,tsx}'] },
});
