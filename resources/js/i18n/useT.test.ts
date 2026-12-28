import { expect, test } from 'vitest';
import { traduzir } from '@/i18n/useT';

const textos = { orcamento: { passo: 'Passo :n de 3 · :nome', erro: { nome: 'Informe seu nome.' } } };

test('encontra o texto pelo endereço', () => {
    expect(traduzir(textos, 'orcamento.erro.nome')).toBe('Informe seu nome.');
});

test('troca os marcadores e mantém os que não receberam valor', () => {
    expect(traduzir(textos, 'orcamento.passo', { n: 1, nome: 'Serviço' })).toBe('Passo 1 de 3 · Serviço');
    expect(traduzir(textos, 'orcamento.passo', { n: 1 })).toBe('Passo 1 de 3 · :nome');
});

test('o valor trocado não é lido como marcador', () => {
    expect(traduzir(textos, 'orcamento.passo', { n: ':nome', nome: 'Ana' })).toBe('Passo :nome de 3 · Ana');
});

test('sem o texto, mostra a chave, para o erro ficar visível', () => {
    expect(traduzir(textos, 'home.hero.titulo')).toBe('home.hero.titulo');
    expect(traduzir(textos, 'orcamento.erro')).toBe('orcamento.erro');
});
