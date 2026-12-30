import { router } from '@inertiajs/react';
import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { SiteLayout } from '@/layouts/SiteLayout';

const pagina = vi.hoisted(() => ({ atual: {} as Record<string, unknown> }));

vi.mock('@inertiajs/react', async (importar) => ({
    ...(await importar<typeof import('@inertiajs/react')>()),
    usePage: () => pagina.atual,
}));

const registrarEvento = vi.hoisted(() => vi.fn());
vi.mock('@/lib/analytics', () => ({ registrarEvento }));

const layout = {
    nav: {
        rotulo: 'Principal',
        inicio: 'Início',
        empresa: 'A empresa',
        servicos: 'Serviços',
        projetos: 'Projetos',
        contato: 'Contato',
        pular: 'Pular para o conteúdo',
        abrir_menu: 'Abrir menu',
        fechar_menu: 'Fechar menu',
        idioma: 'Idioma',
    },
    cta: { orcamento: 'Solicitar orçamento', whatsapp: 'Falar no WhatsApp' },
    cta_final: { titulo_linha_1: 'Tem uma obra em mente?', titulo_linha_2: 'Peça seu orçamento' },
    footer: {
        regiao: 'Paraná e São Paulo',
        direitos: '© :ano GRS Indústria Metalúrgica',
        privacidade: 'Política de privacidade',
        sem_whatsapp: '[WhatsApp]',
        sem_email: '[e-mail]',
    },
};

function abrirPagina(url: string, { idioma = 'pt-BR', contato = { whatsapp: null, email: null } as object } = {}) {
    pagina.atual = {
        url,
        props: {
            name: 'GRS',
            contato,
            textos: { layout },
            idioma: {
                atual: idioma,
                canonical: `http://localhost${url}`,
                alternativas: [
                    { tag: 'pt-BR', url: 'http://localhost/orcamento' },
                    { tag: 'en', url: 'http://localhost/en/quote' },
                ],
            },
        },
    };

    return render(<SiteLayout topoSobreFoto>conteúdo</SiteLayout>);
}

const topo = () => within(screen.getByRole('banner'));
const rodape = () => within(screen.getByRole('contentinfo'));
const destino = (elemento: HTMLElement) => elemento.getAttribute('href');

beforeEach(() => {
    // O jsdom ainda não abre <dialog>.
    HTMLDialogElement.prototype.showModal = function () {
        this.open = true;
    };
    HTMLDialogElement.prototype.close = function () {
        this.open = false;
    };
});

afterEach(() => {
    cleanup();
    window.scrollY = 0;
});

test('na home, o menu rola até as seções e marca a página atual', () => {
    abrirPagina('/?utm_source=teste');

    const inicio = topo().getByRole('link', { name: 'Início' });
    expect(destino(inicio)).toBe('/');
    expect(inicio.getAttribute('aria-current')).toBe('page');
    expect(destino(topo().getByRole('link', { name: 'Serviços' }))).toBe('#servicos');
});

test('fora da home, o menu volta para ela e nenhum item fica marcado', () => {
    abrirPagina('/orcamento');

    expect(destino(topo().getByRole('link', { name: 'A empresa' }))).toBe('/#sobre');
    expect(destino(topo().getByRole('link', { name: 'Contato' }))).toBe('#contato');
    expect(topo().getByRole('link', { name: 'Início' }).getAttribute('aria-current')).toBeNull();
});

test('em inglês, os links ficam nos endereços em inglês', () => {
    abrirPagina('/en/quote', { idioma: 'en' });

    expect(destino(topo().getByRole('link', { name: 'Serviços' }))).toBe('/en#servicos');
    expect(destino(topo().getByRole('link', { name: 'Solicitar orçamento' }))).toBe('/en/quote');
    expect(destino(rodape().getByRole('link', { name: 'Política de privacidade' }))).toBe('/en/privacy');
});

test('o seletor leva à mesma página no outro idioma', () => {
    abrirPagina('/orcamento');

    const ingles = rodape().getByRole('link', { name: 'EN English' });
    expect(destino(ingles)).toBe('http://localhost/en/quote');
    expect(ingles.getAttribute('aria-current')).toBeNull();
    expect(rodape().getByRole('link', { name: 'PT Português' }).getAttribute('aria-current')).toBe('true');
});

test('o menu do celular abre, fecha no botão e fecha ao escolher um item', () => {
    abrirPagina('/');
    const abrir = screen.getByRole('button', { name: 'Abrir menu' });

    expect(screen.queryByRole('dialog')).toBeNull();

    fireEvent.click(abrir);
    fireEvent.click(within(screen.getByRole('dialog')).getByRole('button', { name: 'Fechar menu' }));
    expect(screen.queryByRole('dialog')).toBeNull();

    fireEvent.click(abrir);
    fireEvent.click(within(screen.getByRole('dialog')).getByRole('link', { name: 'Serviços' }));
    expect(screen.queryByRole('dialog')).toBeNull();
});

test('o topo ganha fundo depois que a página rola', () => {
    abrirPagina('/');
    const cabecalho = screen.getByRole('banner');
    expect(cabecalho.className).not.toContain('bg-bg');

    act(() => {
        window.scrollY = 200;
        window.dispatchEvent(new Event('scroll'));
    });

    expect(cabecalho.className).toContain('bg-bg');
});

test('sem contatos confirmados, o rodapé mostra os marcadores', () => {
    abrirPagina('/');

    expect(rodape().getByText('[WhatsApp]')).toBeTruthy();
    expect(rodape().getByText('[e-mail]')).toBeTruthy();
});

test('com os contatos, o rodapé e os botões levam a eles', () => {
    abrirPagina('/', { contato: { whatsapp: '5541999998888', email: 'contato@example.test' } });

    expect(destino(rodape().getByRole('link', { name: '(41) 99999-8888' }))).toBe('https://wa.me/5541999998888');
    expect(destino(rodape().getByRole('link', { name: 'contato@example.test' }))).toBe('mailto:contato@example.test');

    for (const link of screen.getAllByRole('link', { name: 'Falar no WhatsApp' })) {
        expect(destino(link)).toBe('https://wa.me/5541999998888');
    }
});

test('cada caminho para o orçamento e para o WhatsApp é contado, com o lugar do clique', () => {
    vi.spyOn(router, 'visit').mockImplementation(() => {});
    abrirPagina('/privacidade', { contato: { whatsapp: '5541900000000', email: null } });

    for (const link of document.querySelectorAll('a[href="/orcamento"], a[href^="https://wa.me"]')) {
        fireEvent.click(link);
    }

    expect(registrarEvento.mock.calls).toEqual([
        ['orcamento_clicado', { origem: 'topo' }],
        ['orcamento_clicado', { origem: 'menu' }],
        ['orcamento_clicado', { origem: 'convite' }],
        ['whatsapp_clicado', { origem: 'convite' }],
        ['whatsapp_clicado', { origem: 'rodape' }],
        ['whatsapp_clicado', { origem: 'flutuante' }],
    ]);
});
