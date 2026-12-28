import { expect, test } from 'vitest';
import { larguraParaCobrir } from '@/lib/foto';

test('numa caixa alta, a largura da foto vem da altura da caixa', () => {
    const foto = { sources: {}, img: { src: '/foto.jpg', w: 1600, h: 1000 } };

    expect(larguraParaCobrir(foto, '100vw', 680)).toBe('max(100vw, 1088px)');
});
