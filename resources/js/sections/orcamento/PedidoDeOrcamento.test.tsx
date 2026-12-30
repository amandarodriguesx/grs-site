import { router } from '@inertiajs/react';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { PedidoDeOrcamento } from '@/sections/orcamento/PedidoDeOrcamento';
import type { FormularioDeOrcamento } from '@/types/orcamento';

const registrarEvento = vi.hoisted(() => vi.fn());
vi.mock('@/lib/analytics', () => ({ registrarEvento }));

// Sem os textos, cada um aparece pela chave.
vi.mock('@inertiajs/react', async (importar) => ({
    ...(await importar<typeof import('@inertiajs/react')>()),
    usePage: () => ({
        url: '/orcamento',
        props: { idioma: { atual: 'pt-BR' }, contato: { whatsapp: '5541900000000', email: null }, textos: {} },
    }),
}));

const formulario: FormularioDeOrcamento = {
    servicos: [
        {
            codigo: 'skate',
            titulo: 'Pistas de skate',
            descricao: 'Estrutura metálica',
            perguntas: [
                { codigo: 'quantidade', tipo: 'numero', opcoes: [], limite: 99, soSe: null },
                { codigo: 'itens_da_pista', tipo: 'varias', opcoes: ['rampas', 'half-pipe'], limite: 0, soSe: null },
                { codigo: 'pintura', tipo: 'escolha', opcoes: ['uma-cor', 'com-detalhes'], limite: 0, soSe: null },
                { codigo: 'detalhes_da_pintura', tipo: 'texto', opcoes: [], limite: 500, soSe: ['pintura', 'com-detalhes'] },
            ],
        },
        { codigo: 'laser', titulo: 'Corte a laser', descricao: 'Peças', perguntas: [] },
    ],
    servicoMarcado: null,
    prazos: ['sem-data'],
    maximoDeFotos: 5,
};

const post = vi.spyOn(router, 'post');

beforeEach(() => {
    registrarEvento.mockReset();
    post.mockReset().mockImplementation(() => {});
});
afterEach(cleanup);

const abrir = (mudancas: Partial<FormularioDeOrcamento> = {}, chaveDoCaptcha: string | null = null) =>
    render(<PedidoDeOrcamento formulario={{ ...formulario, ...mudancas }} enviado={null} chaveDoCaptcha={chaveDoCaptcha} />);
const tocar = (nome: string | RegExp) => fireEvent.click(screen.getByRole('button', { name: nome }));
const escrever = (rotulo: string | RegExp, value: string) => fireEvent.change(screen.getByLabelText(rotulo), { target: { value } });
const continuar = () => tocar(/orcamento\.continuar/);

test('sem serviço, não passa do primeiro passo e diz o que falta', () => {
    abrir();
    continuar();

    expect(screen.getByRole('alert').textContent).toBe('orcamento.erros.servico');

    tocar(/Pistas de skate/);
    expect(screen.queryByRole('alert')).toBeNull();
    continuar();
    expect(screen.getByRole('heading').textContent).toBe('orcamento.passos.detalhes.titulo');
    expect(document.activeElement).toBe(screen.getByRole('heading'));
});

test('o serviço que veio do endereço já está marcado', () => {
    abrir({ servicoMarcado: 'laser' });

    expect(screen.getByRole('button', { name: /Corte a laser/ }).getAttribute('aria-pressed')).toBe('true');
});

test('as perguntas mudam com o serviço e ficam recolhidas', () => {
    abrir({ servicoMarcado: 'laser' });
    continuar();
    expect(screen.queryByText('orcamento.mais_detalhes')).toBeNull();

    tocar(/orcamento\.voltar/);
    tocar(/Pistas de skate/);
    continuar();
    expect(screen.queryByRole('group', { name: 'pintura' })).toBeNull();
    tocar('orcamento.mais_detalhes');
    expect(screen.getByRole('group', { name: 'pintura' })).toBeTruthy();
    expect(screen.queryByLabelText('detalhes_da_pintura')).toBeNull();
    tocar('com-detalhes');
    expect(screen.getByLabelText('detalhes_da_pintura')).toBeTruthy();
});

test('envia tudo o que foi preenchido nos três passos', async () => {
    abrir({ servicoMarcado: 'skate' });
    continuar();
    escrever('orcamento.campos.cidade', 'Curitiba, PR');
    tocar('orcamento.mais_detalhes');
    escrever('quantidade', '2');
    tocar('rampas');
    const foto = new File(['x'], 'local.jpg', { type: 'image/jpeg' });
    fireEvent.change(screen.getByLabelText('orcamento.campos.fotos'), {
        target: { files: [foto, new File(['x'], 'contrato.pdf', { type: 'application/pdf' })] },
    });
    expect(screen.getByText('local.jpg')).toBeTruthy();
    expect(screen.getByRole('alert').textContent).toBe('orcamento.erros.foto');
    continuar();

    tocar(/orcamento\.enviar/);
    expect(screen.getAllByRole('alert').map(({ textContent }) => textContent)).toEqual([
        'orcamento.erros.nome',
        'orcamento.erros.whatsapp',
        'orcamento.erros.consentimento',
    ]);
    expect(document.activeElement).toBe(screen.getByLabelText('orcamento.campos.nome'));
    expect(post).not.toHaveBeenCalled();

    escrever('orcamento.campos.nome', 'Pessoa de Teste');
    escrever('orcamento.campos.whatsapp', '(41) 90000-0000');
    fireEvent.click(screen.getByRole('checkbox'));
    tocar(/orcamento\.enviar/);

    expect(post).toHaveBeenCalledOnce();
    expect(post.mock.calls[0]?.[0]).toBe('/orcamento');
    expect(post.mock.calls[0]?.[1]).toMatchObject({
        servico: 'skate',
        cidade: 'Curitiba, PR',
        especificacoes: { quantidade: '2', itens_da_pista: ['rampas'] },
        fotos: [foto],
        nome: 'Pessoa de Teste',
        whatsapp: '(41) 90000-0000',
        consentimento: true,
    });

    // O evento conta só depois que o servidor aceita, e não leva nenhum dado da pessoa.
    expect(registrarEvento).not.toHaveBeenCalled();
    await act(async () => {
        await post.mock.calls[0]?.[2]?.onSuccess?.({} as never);
    });
    expect(registrarEvento.mock.calls).toEqual([['pedido_enviado', { servico: 'skate' }]]);
});

test('um erro do servidor leva ao passo do campo', async () => {
    abrir({ servicoMarcado: 'skate' });
    continuar();
    continuar();
    escrever('orcamento.campos.nome', 'Pessoa');
    escrever('orcamento.campos.whatsapp', '41900000000');
    fireEvent.click(screen.getByRole('checkbox'));
    tocar(/orcamento\.enviar/);

    await act(async () => {
        await post.mock.calls[0]?.[2]?.onError?.({ 'especificacoes.pintura': 'Confira esta resposta.' });
    });

    expect(screen.getByRole('heading').textContent).toBe('orcamento.passos.detalhes.titulo');
    expect(screen.getByRole('alert').textContent).toBe('Confira esta resposta.');
});

test('com captcha ligado, não envia sem o código', () => {
    abrir({ servicoMarcado: 'laser' }, 'chave-publica');
    continuar();
    continuar();
    escrever('orcamento.campos.nome', 'Pessoa');
    escrever('orcamento.campos.whatsapp', '41900000000');
    fireEvent.click(screen.getByRole('checkbox'));
    tocar(/orcamento\.enviar/);

    expect(screen.getByRole('alert').textContent).toBe('orcamento.erros.captcha');
    // A mensagem manda falar no WhatsApp: o link vem junto.
    expect(screen.getByRole('link', { name: /cta\.whatsapp/ }).getAttribute('href')).toBe('https://wa.me/5541900000000');
    expect(post).not.toHaveBeenCalled();
});

test('a confirmação leva ao WhatsApp da GRS com a mensagem pronta', () => {
    render(<PedidoDeOrcamento formulario={formulario} enviado={{ nome: 'Ana', servico: 'skate' }} chaveDoCaptcha={null} />);

    const link = screen.getByRole('link', { name: /confirmacao\.whatsapp/ }).getAttribute('href');
    expect(link).toContain('https://wa.me/5541900000000?text=orcamento.confirmacao.mensagem');
    expect(document.activeElement).toBe(screen.getByRole('heading'));

    fireEvent.click(screen.getByRole('link', { name: /confirmacao\.whatsapp/ }));
    expect(registrarEvento).toHaveBeenCalledWith('whatsapp_clicado', { origem: 'confirmacao' });
});
