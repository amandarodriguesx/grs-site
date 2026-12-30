import { act, cleanup, render, screen } from '@testing-library/react';
import { afterEach, expect, test, vi } from 'vitest';
import { Imagem } from '@/components/ui/Imagem';

const foto = { src: '/obra.jpg', alt: 'Obra', width: 1200, height: 900 };

afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
});

test('a foto sob demanda só entra depois que a página carrega', () => {
    let estado: DocumentReadyState = 'interactive';
    vi.spyOn(document, 'readyState', 'get').mockImplementation(() => estado);
    render(<Imagem foto={foto} />);

    expect(screen.queryByRole('img')).toBeNull();
    // Quem não tem JavaScript vê a foto por aqui.
    expect(document.querySelector('noscript')).toBeTruthy();

    act(() => {
        estado = 'complete';
        window.dispatchEvent(new Event('load'));
    });
    expect(screen.getByRole('img', { name: 'Obra' }).getAttribute('loading')).toBe('lazy');
    expect(document.querySelector('noscript')).toBeNull();
});

test('a foto principal não espera nada', () => {
    vi.spyOn(document, 'readyState', 'get').mockReturnValue('loading');
    render(<Imagem foto={foto} prioridade="alta" />);

    expect(screen.getByRole('img', { name: 'Obra' }).getAttribute('fetchpriority')).toBe('high');
});
