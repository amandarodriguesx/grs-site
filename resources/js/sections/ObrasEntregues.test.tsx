import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, test, vi } from 'vitest';
import { ObrasEntregues } from '@/sections/ObrasEntregues';
import type { Projeto } from '@/types/projeto';

vi.mock('@inertiajs/react', async (importar) => ({
    ...(await importar<typeof import('@inertiajs/react')>()),
    usePage: () => ({
        url: '/',
        props: {
            textos: {
                home: {
                    obras: {
                        filtro_todas: 'Todas',
                        sem_nome: '[Nome da obra]',
                        sem_cidade: '[Cidade]',
                        sem_ano: '[Ano]',
                        categorias: {
                            quadras: { filtro: 'Quadras', ficha: 'Quadra' },
                            skate: { filtro: 'Skate', ficha: 'Skate' },
                        },
                    },
                },
            },
        },
    }),
}));

afterEach(cleanup);

const quadra: Projeto = {
    codigo: 'exemplo-quadra',
    categoria: 'quadras',
    nome: null,
    cidade: null,
    ano: null,
    descricaoDaFoto: 'Quadra coberta',
};
const pista: Projeto = {
    codigo: 'exemplo-skate',
    categoria: 'skate',
    nome: 'Pista de teste',
    cidade: 'Cidade de teste',
    ano: 2020,
    descricaoDaFoto: 'Rampa à noite',
};

const obras = () => screen.getAllByRole('img').map((foto) => foto.getAttribute('alt'));

test('mostra a ficha de cada obra, com marcador no dado que falta', () => {
    render(<ObrasEntregues projetos={[quadra, pista]} />);

    expect(screen.getByRole('heading', { name: '[Nome da obra]' })).toBeTruthy();
    expect(screen.getByText('Quadra · [Cidade] · [Ano]')).toBeTruthy();
    expect(screen.getByText('Skate · Cidade de teste · 2020')).toBeTruthy();
});

test('filtra por serviço e volta a mostrar todas', () => {
    render(<ObrasEntregues projetos={[quadra, pista]} />);
    expect(screen.getAllByRole('button').map((botao) => botao.textContent)).toEqual(['Todas', 'Quadras', 'Skate']);

    fireEvent.click(screen.getByRole('button', { name: 'Skate' }));
    expect(obras()).toEqual(['Rampa à noite']);
    expect(screen.getByRole('button', { name: 'Skate' }).getAttribute('aria-pressed')).toBe('true');
    expect(screen.getByRole('button', { name: 'Todas' }).getAttribute('aria-pressed')).toBe('false');

    fireEvent.click(screen.getByRole('button', { name: 'Todas' }));
    expect(obras()).toEqual(['Quadra coberta', 'Rampa à noite']);
});

test('com uma categoria só, não há filtros', () => {
    render(<ObrasEntregues projetos={[quadra]} />);

    expect(screen.queryByRole('button')).toBeNull();
});
