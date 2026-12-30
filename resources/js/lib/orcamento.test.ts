import { expect, test } from 'vitest';
import { alternarOpcao, fotoServe, passoDoErro, temDDD } from '@/lib/orcamento';

test.each([
    [{ servico: 'x', nome: 'x' }, 1],
    [{ 'especificacoes.pintura': 'x', nome: 'x' }, 2],
    [{ 'fotos.0': 'x' }, 2],
    [{ whatsapp: 'x' }, 3],
    [{ envio: 'x' }, 3],
])('volta ao passo do primeiro erro: %o', (erros, passo) => {
    expect(passoDoErro(erros)).toBe(passo);
});

test('"ainda não sei" não combina com as outras opções', () => {
    expect(alternarOpcao(['rampas'], 'half-pipe')).toEqual(['rampas', 'half-pipe']);
    expect(alternarOpcao(['rampas'], 'rampas')).toEqual([]);
    expect(alternarOpcao(['rampas'], 'nao-sei')).toEqual(['nao-sei']);
    expect(alternarOpcao(['nao-sei'], 'rampas')).toEqual(['rampas']);
});

test('confere o DDD e o tipo da foto', () => {
    expect(temDDD('(41) 90000-0000')).toBe(true);
    expect(temDDD('90000-0000')).toBe(false);
    expect(fotoServe(new File(['x'], 'a.jpg', { type: 'image/jpeg' }))).toBe(true);
    expect(fotoServe(new File(['x'], 'a.pdf', { type: 'application/pdf' }))).toBe(false);
});
