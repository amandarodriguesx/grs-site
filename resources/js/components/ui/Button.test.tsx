import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, test, vi } from 'vitest';
import { Button } from '@/components/ui/Button';

afterEach(cleanup);

test('mostra o texto e responde ao clique', () => {
    const aoClicar = vi.fn();
    render(<Button onClick={aoClicar}>Solicitar orçamento</Button>);

    const botao = screen.getByRole('button', { name: 'Solicitar orçamento' });
    fireEvent.click(botao);

    expect(aoClicar).toHaveBeenCalledOnce();
    expect(botao.getAttribute('type')).toBe('button');
});
