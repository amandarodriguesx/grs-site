import { readFileSync } from 'node:fs';
import inertia from '@inertiajs/vite';
import { wayfinder } from '@laravel/vite-plugin-wayfinder';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import laravel from 'laravel-vite-plugin';
import { defineConfig } from 'vite';
import { imagetools, type TransformFactory } from 'vite-imagetools';

type Tokens = { focal: { tokens: { name: string; value: string }[] } };

const { focal } = JSON.parse(readFileSync(new URL('./design/tokens/tokens.json', import.meta.url), 'utf8')) as Tokens;

/** Quantos por cento da foto ficam à esquerda do ponto `focal-*`. */
function pontoDoFoco(nome: string): string {
    const [horizontal = ''] = focal.tokens.find(({ name }) => name === nome)?.value.split(' ') ?? [];
    const ponto = horizontal === 'center' ? 50 : parseFloat(horizontal);

    if (Number.isNaN(ponto)) {
        throw new Error(`O foco "${nome}" não existe em design/tokens/tokens.json.`);
    }

    return String(ponto);
}

/**
 * `corte=480x680&foco=focal-...` corta os lados da foto que uma caixa alta esconderia. O corte segue o ponto do token,
 * então o enquadramento na tela é o mesmo da foto inteira.
 */
const cortar: TransformFactory<{ corte: string; esquerda: string }> = ({ corte, esquerda }) => {
    const [largura, altura] = (corte ?? '').split('x').map(Number);

    if (!largura || !altura) {
        return undefined;
    }

    return ({ info }, foto) => {
        const width = Math.min(info.width, Math.round((info.height * largura) / altura));
        const left = Math.round(((info.width - width) * Number(esquerda)) / 100);

        // O passo seguinte do imagetools relê a medida de `autoOriented`.
        info.width = info.autoOriented.width = width;

        return foto.extract({ left, top: 0, width, height: info.height });
    };
};

/** Sem isto, uma mudança no imagetools faria o corte sumir sem aviso, e a foto apareceria borrada no celular. */
const conferirCorte: TransformFactory<{ corte: string }> = ({ corte }) => {
    const [largura, altura] = (corte ?? '').split('x').map(Number);

    if (!largura || !altura) {
        return undefined;
    }

    return ({ info }, foto) => {
        if (Math.abs(info.width / info.height - largura / altura) > 0.01) {
            throw new Error(`O corte ${corte} não foi aplicado: a foto saiu com ${info.width}x${info.height}.`);
        }

        return foto;
    };
};

export default defineConfig({
    plugins: [
        laravel({ input: ['resources/css/app.css', 'resources/js/app.tsx'], refresh: true }),
        inertia(),
        react(),
        tailwindcss(),
        // Fotos em qualidade 75: em AVIF, quase igual ao original pela metade do peso (ADR 0012).
        imagetools({
            defaultDirectives: ({ searchParams }) => {
                const foco = searchParams.get('foco');

                return new URLSearchParams({
                    ...(searchParams.has('as') ? { quality: '75' } : {}),
                    ...(foco ? { esquerda: pontoDoFoco(foco) } : {}),
                });
            },
            extendTransforms: (padrao) => [cortar, ...padrao, conferirCorte],
        }),
        wayfinder({ formVariants: true }),
    ],
    server: {
        watch: { ignored: ['**/.claude/**', '**/storage/**', '**/vendor/**'] },
    },
});
