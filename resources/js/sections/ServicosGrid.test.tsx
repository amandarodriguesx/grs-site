import { cleanup, render, screen, within } from '@testing-library/react';
import { afterEach, expect, test, vi } from 'vitest';
import { ServicosGrid } from '@/sections/ServicosGrid';

const idioma = vi.hoisted(() => ({ atual: 'pt-BR' }));

vi.mock('@inertiajs/react', async (importar) => ({
    ...(await importar<typeof import('@inertiajs/react')>()),
    usePage: () => ({ url: '/', props: { idioma, textos: { home: { servicos: { saiba_mais: 'Saiba mais' } } } } }),
}));

afterEach(cleanup);

const servicos = [
    { codigo: 'quadras', titulo: ['Quadras de', 'futebol sintético'], descricao: 'Do piso à cobertura.', descricaoDaFoto: 'Quadra coberta', destaque: true },
    { codigo: 'skate', titulo: ['Pistas de', 'skate'], descricao: 'Estrutura metálica.', descricaoDaFoto: 'Rampa à noite', destaque: false },
] satisfies Parameters<typeof ServicosGrid>[0]['servicos'];

test('cada serviço tem título, foto em formato leve e leva ao orçamento já marcado', () => {
    render(<ServicosGrid servicos={servicos} />);

    const cards = screen.getAllByRole('listitem');
    expect(cards).toHaveLength(2);

    const quadras = within(cards[0] as HTMLElement);
    expect(quadras.getByRole('heading', { name: 'Quadras de futebol sintético' })).toBeTruthy();
    expect(quadras.getByRole('link').getAttribute('href')).toBe('/orcamento?servico=quadras');
    expect(quadras.getByRole('img', { name: 'Quadra coberta' }).getAttribute('loading')).toBe('lazy');
    expect(cards[0]?.querySelector('source')?.getAttribute('type')).toBe('image/avif');
});

test('em inglês, leva ao orçamento em inglês', () => {
    idioma.atual = 'en';
    render(<ServicosGrid servicos={servicos} />);

    expect(screen.getAllByRole('link')[1]?.getAttribute('href')).toBe('/en/quote?servico=skate');
});
