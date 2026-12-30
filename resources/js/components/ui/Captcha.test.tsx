import { cleanup, render, waitFor } from '@testing-library/react';
import { afterEach, expect, test, vi } from 'vitest';
import { Captcha } from '@/components/ui/Captcha';

afterEach(cleanup);

test('baixa o script uma vez, entrega o código e se retira ao sair', async () => {
    const desenhar = vi.fn((_onde: HTMLElement, opcoes: { callback: (token: string) => void }) => {
        opcoes.callback('codigo');

        return 'widget-1';
    });
    const remover = vi.fn();
    window.turnstile = { render: desenhar, remove: remover };
    const aoReceber = vi.fn();
    const { unmount } = render(<Captcha siteKey="chave" language="pt-BR" onToken={aoReceber} />);

    const scripts = document.querySelectorAll<HTMLScriptElement>('script[src*="challenges.cloudflare.com"]');
    expect(scripts).toHaveLength(1);
    scripts[0]?.dispatchEvent(new Event('load'));

    await waitFor(() => expect(aoReceber).toHaveBeenCalledWith('codigo'));
    expect(desenhar.mock.calls[0]?.[1]).toMatchObject({ sitekey: 'chave', language: 'pt-BR' });

    unmount();
    expect(remover).toHaveBeenCalledWith('widget-1');
});
