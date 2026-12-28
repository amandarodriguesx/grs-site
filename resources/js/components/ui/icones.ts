import { createLucideIcon } from 'lucide-react';

/** Ícones do mockup sem equivalente no Lucide. Os traços vêm de design/mockups/source/Main.dc.html. */

export const BolaDeFutebol = createLucideIcon('BolaDeFutebol', [
    ['circle', { cx: '12', cy: '12', r: '9', key: 'bola' }],
    [
        'path',
        {
            d: 'M12 7.5l3.3 2.4-1.3 3.9h-4l-1.3-3.9zM12 7.5V3.2M15.3 9.9l4.2-1.4M14 13.8l2.6 3.6M10 13.8l-2.6 3.6M8.7 9.9L4.5 8.5',
            key: 'gomos',
        },
    ],
]);

export const Skate = createLucideIcon('Skate', [
    ['path', { d: 'M2.5 10.5c.8 1.8 2.2 2.8 4 2.8h11c1.8 0 3.2-1 4-2.8', key: 'prancha' }],
    ['circle', { cx: '7.5', cy: '17', r: '1.8', key: 'roda-1' }],
    ['circle', { cx: '16.5', cy: '17', r: '1.8', key: 'roda-2' }],
    ['path', { d: 'M7.5 13.3v1.9M16.5 13.3v1.9', key: 'eixos' }],
]);

export const CorteALaser = createLucideIcon('CorteALaser', [
    [
        'path',
        { d: 'M9 2.5h6v5l-3 3-3-3zM12 10.5v5M3 20.5h18M8.5 18.5l-2 1.5M15.5 18.5l2 1.5M12 18v2.5', key: 'bico' },
    ],
]);

export const WhatsApp = createLucideIcon('WhatsApp', [
    ['path', { d: 'M3 21l1.6-4.8A8.5 8.5 0 1 1 8 19.6L3 21z', key: 'balao' }],
    [
        'path',
        {
            d: 'M9 9.5c0 3 2.5 5.5 5.5 5.5l1.2-1.4-2-1-.9.8c-.9-.4-1.8-1.3-2.2-2.2l.8-.9-1-2L9 9.5z',
            key: 'telefone',
        },
    ],
]);
