import { expect, test } from 'vitest';
import { formatarWhatsApp, linkDoWhatsApp } from '@/lib/whatsapp';

test('o link leva só os dígitos', () => {
    expect(linkDoWhatsApp('+55 (41) 99999-8888')).toBe('https://wa.me/5541999998888');
});

test('sem número, o link abre o WhatsApp sem destinatário', () => {
    expect(linkDoWhatsApp(null)).toBe('https://wa.me/');
});

test.each([
    ['5541999998888', '(41) 99999-8888'],
    ['554133334444', '(41) 3333-4444'],
    ['351912345678', '+351912345678'],
])('mostra %s como %s', (numero, esperado) => {
    expect(formatarWhatsApp(numero)).toBe(esperado);
});
