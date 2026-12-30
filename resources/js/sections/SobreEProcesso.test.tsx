import { cleanup, render, screen, within } from '@testing-library/react';
import { afterEach, expect, test, vi } from 'vitest';
import { ComoTrabalhamos } from '@/sections/ComoTrabalhamos';
import { Sobre } from '@/sections/Sobre';

vi.mock('@inertiajs/react', async (importar) => ({
    ...(await importar<typeof import('@inertiajs/react')>()),
    usePage: () => ({
        url: '/',
        props: {
            textos: {
                home: {
                    sobre: {
                        titulo_linha_1: 'Tradição, inovação',
                        titulo_linha_2: 'e compromisso',
                        alt_foto: 'Skatista à noite',
                        pilares: { qualidade: { titulo: 'Qualidade', texto: 'em cada detalhe' } },
                    },
                    processo: { passo_1: { titulo: 'Contato', texto: 'Você conta o que precisa.' } },
                },
            },
        },
    }),
}));

afterEach(cleanup);

test('o Sobre tem título, três pilares e foto que só carrega perto da tela', () => {
    const { container } = render(<Sobre />);

    // O menu "A empresa" leva a esta âncora.
    expect(container.querySelector('section')?.id).toBe('sobre');
    expect(screen.getByRole('heading', { level: 2, name: 'Tradição, inovação e compromisso' })).toBeTruthy();
    expect(screen.getAllByRole('listitem')).toHaveLength(3);
    expect(screen.getByRole('heading', { level: 3, name: 'Qualidade' })).toBeTruthy();
    expect(screen.getByRole('img', { name: 'Skatista à noite' }).getAttribute('loading')).toBe('lazy');
});

test('como trabalhamos é uma lista numerada de quatro passos', () => {
    render(<ComoTrabalhamos />);

    const passos = within(screen.getByRole('list')).getAllByRole('listitem');
    expect(screen.getByRole('list').tagName).toBe('OL');
    expect(passos).toHaveLength(4);
    expect(within(passos[0] as HTMLElement).getByRole('heading', { name: 'Contato' })).toBeTruthy();
    expect(within(passos[0] as HTMLElement).getByText('Você conta o que precisa.')).toBeTruthy();
});
