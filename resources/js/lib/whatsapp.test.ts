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

test('a mensagem vai escrita no link, com acentos e quebras de linha', () => {
    expect(linkDoWhatsApp('5541900000000', 'Olá!\nServiço: 1 & 2')).toBe(
        'https://wa.me/5541900000000?text=Ol%C3%A1!%0AServi%C3%A7o%3A%201%20%26%202',
    );
});
