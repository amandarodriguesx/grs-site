import inertia from '@inertiajs/vite';
import { wayfinder } from '@laravel/vite-plugin-wayfinder';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import laravel from 'laravel-vite-plugin';
import { defineConfig } from 'vite';
import { imagetools } from 'vite-imagetools';

export default defineConfig({
    plugins: [
        laravel({ input: ['resources/css/app.css', 'resources/js/app.tsx'], refresh: true }),
        inertia(),
        react(),
        tailwindcss(),
        // Fotos em qualidade 75: em AVIF, quase igual ao original pela metade do peso (ADR 0012).
        imagetools({
            defaultDirectives: (foto) => new URLSearchParams(foto.searchParams.has('as') ? { quality: '75' } : {}),
        }),
        wayfinder({ formVariants: true }),
    ],
    server: {
        watch: { ignored: ['**/.claude/**', '**/storage/**', '**/vendor/**'] },
    },
});
