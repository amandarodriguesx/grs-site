import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, expect, test, vi } from 'vitest';
import { PoliticaDePrivacidade } from '@/sections/PoliticaDePrivacidade';

const contato = vi.hoisted(() => ({ whatsapp: null as string | null, email: null as string | null }));

// Sem os textos, cada um aparece pela chave.
vi.mock('@inertiajs/react', () => ({ usePage: () => ({ props: { contato, textos: {} } }) }));

afterEach(cleanup);

test('sem os contatos, mostra os marcadores no lugar dos links', () => {
    render(<PoliticaDePrivacidade />);

    expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(7);
    expect(screen.getByText('privacidade.aviso')).toBeTruthy();
    expect(screen.getByText('layout.footer.sem_email')).toBeTruthy();
    expect(screen.queryByRole('link')).toBeNull();
});

test('com os contatos, dá para pedir por e-mail ou WhatsApp', () => {
    contato.email = 'contato@example.test';
    contato.whatsapp = '5541900000000';
    render(<PoliticaDePrivacidade />);

    expect(screen.getByRole('link', { name: 'contato@example.test' }).getAttribute('href')).toBe('mailto:contato@example.test');
    expect(screen.getByRole('link', { name: '(41) 90000-0000' }).getAttribute('href')).toBe('https://wa.me/5541900000000');
});
