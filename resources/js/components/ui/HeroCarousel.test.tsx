import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { HeroCarousel } from '@/components/ui/HeroCarousel';

const navegador = { semMovimento: false, aba: 'visible', carga: 'complete', fotosQueFalham: [] as string[] };

const fotos = ['Quadras', 'Skate', 'Estruturas'].map((nome) => ({
    foto: { src: `/${nome}.jpg`, alt: `Foto de ${nome}`, width: 1600, height: 900 },
    rotulo: `Mostrar ${nome}`,
}));

beforeEach(() => {
    Object.assign(navegador, { semMovimento: false, aba: 'visible', carga: 'complete', fotosQueFalham: [] });
    vi.useFakeTimers();
    vi.stubGlobal('matchMedia', () => ({
        matches: navegador.semMovimento,
        addEventListener: () => {},
        removeEventListener: () => {},
    }));
    vi.spyOn(document, 'visibilityState', 'get').mockImplementation(() => navegador.aba as DocumentVisibilityState);
    vi.spyOn(document, 'readyState', 'get').mockImplementation(() => navegador.carga as DocumentReadyState);
    vi.spyOn(HTMLImageElement.prototype, 'naturalWidth', 'get').mockImplementation(function (this: HTMLImageElement) {
        return navegador.fotosQueFalham.includes(this.alt) ? 0 : 1600;
    });
});

afterEach(() => {
    cleanup();
    vi.useRealTimers();
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
});

function abrir(lista = fotos) {
    render(
        <HeroCarousel fotos={lista} rotulo="Fotos">
            <a href="/orcamento">Solicitar orçamento</a>
        </HeroCarousel>,
    );
}

const passar = (segundos: number) => act(() => vi.advanceTimersByTime(segundos * 1000));
/** Só a foto da vez é lida pelo leitor de tela. */
const naTela = () => screen.getByRole('img').getAttribute('alt');
const secao = () => screen.getByRole('link').closest('section') as HTMLElement;
const indicadores = () => screen.getByRole('group');

test('troca de foto a cada 4 segundos e volta à primeira', () => {
    abrir();
    expect(naTela()).toBe('Foto de Quadras');

    passar(3);
    expect(naTela()).toBe('Foto de Quadras');
    passar(1);
    expect(naTela()).toBe('Foto de Skate');
    passar(8);
    expect(naTela()).toBe('Foto de Quadras');
});

test('escolher uma foto mostra a foto e para a troca automática', () => {
    abrir();
    fireEvent.click(screen.getByRole('button', { name: 'Mostrar Estruturas' }));

    expect(naTela()).toBe('Foto de Estruturas');
    expect(screen.getByRole('button', { name: 'Mostrar Estruturas' }).getAttribute('aria-pressed')).toBe('true');

    passar(60);
    expect(naTela()).toBe('Foto de Estruturas');
});

test('o mouse parado sobre a foto não interrompe a troca', () => {
    abrir();
    fireEvent.pointerEnter(secao(), { pointerType: 'mouse' });
    passar(4);

    expect(naTela()).toBe('Foto de Skate');
});

test('a foto anterior continua inteira embaixo da nova', () => {
    abrir();
    passar(4);
    const camadas = [...document.querySelectorAll('img')].map((imagem) => imagem.closest('div')?.className ?? '');

    expect(camadas[0]).not.toContain('opacity-0');
    expect(camadas[1]).toContain('animate-surgir');
    expect(camadas[2]).toContain('opacity-0');
});

test('pausa com o mouse nos indicadores e continua quando ele sai', () => {
    abrir();
    fireEvent.pointerEnter(indicadores(), { pointerType: 'mouse' });
    passar(20);
    expect(naTela()).toBe('Foto de Quadras');

    fireEvent.pointerLeave(indicadores(), { pointerType: 'mouse' });
    passar(7);
    expect(naTela()).toBe('Foto de Skate');
});

test('um toque na tela não deixa o carrossel preso', () => {
    abrir();
    fireEvent.pointerEnter(indicadores(), { pointerType: 'touch' });
    passar(7);

    expect(naTela()).toBe('Foto de Skate');
});

test('pausa com o foco do teclado dentro dele', () => {
    abrir();
    act(() => screen.getByRole('link').focus());
    passar(20);
    expect(naTela()).toBe('Foto de Quadras');

    act(() => screen.getByRole('link').blur());
    passar(7);
    expect(naTela()).toBe('Foto de Skate');
});

test('pausa com a aba escondida', () => {
    abrir();
    act(() => {
        navegador.aba = 'hidden';
        document.dispatchEvent(new Event('visibilitychange'));
    });
    passar(20);

    expect(naTela()).toBe('Foto de Quadras');
});

test('pula a foto que não carregou', () => {
    navegador.fotosQueFalham = ['Foto de Skate'];
    abrir();
    passar(7);

    expect(naTela()).toBe('Foto de Estruturas');
});

test('com "reduzir movimento", fica só a primeira foto', () => {
    navegador.semMovimento = true;
    abrir();
    passar(60);

    expect(naTela()).toBe('Foto de Quadras');
    expect(document.querySelectorAll('img')).toHaveLength(1);
    expect(screen.queryByRole('button')).toBeNull();
});

test('as outras fotos só entram depois que a página carrega', () => {
    navegador.carga = 'interactive';
    abrir();
    expect(document.querySelectorAll('img')).toHaveLength(1);
    expect(screen.getByRole('img').getAttribute('fetchpriority')).toBe('high');

    act(() => {
        navegador.carga = 'complete';
        window.dispatchEvent(new Event('load'));
    });
    expect(document.querySelectorAll('img')).toHaveLength(3);
});

test('com uma foto só, não há indicadores', () => {
    abrir(fotos.slice(0, 1));

    expect(screen.queryByRole('button')).toBeNull();
});
