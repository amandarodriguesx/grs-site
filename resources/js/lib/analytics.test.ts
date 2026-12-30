import { afterEach, expect, test, vi } from 'vitest';
import { registrarEvento } from '@/lib/analytics';

const console_ = vi.spyOn(console, 'debug').mockImplementation(() => {});

afterEach(() => {
    vi.unstubAllEnvs();
    console_.mockClear();
});

test('no desenvolvimento, o evento aparece no console', () => {
    registrarEvento('orcamento_clicado', { origem: 'hero' });

    expect(console_).toHaveBeenCalledWith('[evento]', 'orcamento_clicado', { origem: 'hero' });
});

test('no site publicado, nada acontece enquanto não há fornecedor', () => {
    vi.stubEnv('DEV', false);
    registrarEvento('whatsapp_clicado', { origem: 'rodape' });

    expect(console_).not.toHaveBeenCalled();
});
