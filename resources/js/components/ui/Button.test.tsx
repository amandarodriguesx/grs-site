import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, test, vi } from 'vitest';
import { Button, ButtonLink } from '@/components/ui/Button';

afterEach(cleanup);

test('mostra o texto e responde ao clique', () => {
    const aoClicar = vi.fn();
    render(<Button onClick={aoClicar}>Solicitar orçamento</Button>);

    const botao = screen.getByRole('button', { name: 'Solicitar orçamento' });
    fireEvent.click(botao);

    expect(aoClicar).toHaveBeenCalledOnce();
    expect(botao.getAttribute('type')).toBe('button');
});

test('a seta é decorativa e não entra no nome do link', () => {
    render(
        <ButtonLink href="/orcamento" arrow>
            Solicitar orçamento
        </ButtonLink>,
    );

    const link = screen.getByRole('link', { name: 'Solicitar orçamento' });

    expect(link.getAttribute('href')).toBe('/orcamento');
    expect(link.getAttribute('target')).toBeNull();
    expect(link.textContent).toContain('→');
});

test('o link externo abre em nova aba sem expor a página de origem', () => {
    render(
        <ButtonLink href="https://wa.me/" external>
            Falar no WhatsApp
        </ButtonLink>,
    );

    const link = screen.getByRole('link', { name: 'Falar no WhatsApp' });

    expect(link.getAttribute('target')).toBe('_blank');
    expect(link.getAttribute('rel')).toBe('noopener noreferrer');
});
