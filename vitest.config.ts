import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

// Separado do vite.config.ts: os testes não precisam do Laravel nem do Wayfinder.
export default defineConfig({
    plugins: [react()],
    resolve: { alias: { '@': fileURLToPath(new URL('./resources/js', import.meta.url)) } },
    test: { environment: 'jsdom', include: ['resources/js/**/*.test.{ts,tsx}'] },
});
