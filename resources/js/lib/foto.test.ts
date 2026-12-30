import { expect, test } from 'vitest';
import { larguraParaCobrir, montarFoto } from '@/lib/foto';

test('numa caixa alta, a largura da foto vem da altura da caixa', () => {
    const foto = { sources: {}, img: { src: '/foto.jpg', w: 1600, h: 1000 } };

    expect(larguraParaCobrir(foto, '100vw', 680)).toBe('max(100vw, 1088px)');
});

test('a versão de celular vem antes da foto inteira, com a própria largura', () => {
    const imagem = { sources: { avif: '/inteira.avif 2400w' }, img: { src: '/inteira.jpg', w: 2400, h: 1350 } };
    const celular = { sources: { avif: '/corte.avif 950w' }, img: { src: '/corte.jpg', w: 950, h: 1346 } };
    const foto = montarFoto(imagem, { alt: 'Obra', sizes: '100vw' }, { imagem: celular, media: '(max-width: 480px)', sizes: '480px' });

    expect(foto.src).toBe('/inteira.jpg');
    expect(foto.sources).toEqual([
        { type: 'image/avif', srcSet: '/corte.avif 950w', media: '(max-width: 480px)', sizes: '480px' },
        { type: 'image/avif', srcSet: '/inteira.avif 2400w' },
    ]);
});
