import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, test, vi } from 'vitest';
import { CheckboxField, SelectField, TextAreaField, TextField } from '@/components/ui/Field';
import { Stepper } from '@/components/ui/Stepper';
import { WhatsAppFab } from '@/components/ui/WhatsAppFab';

afterEach(cleanup);

test('o rótulo leva ao campo, que avisa quando muda', () => {
    const aoMudar = vi.fn();
    render(<TextField label="E-mail" hint="(opcional)" type="email" onChange={aoMudar} />);

    const campo = screen.getByLabelText('E-mail (opcional)');
    fireEvent.change(campo, { target: { value: 'voce@example.test' } });

    expect(aoMudar).toHaveBeenCalledOnce();
    expect(campo.getAttribute('aria-invalid')).toBeNull();
    expect(screen.queryByRole('alert')).toBeNull();
});

test.each([
    ['texto', <TextField key="a" label="Campo" error="Informe o campo." />],
    ['texto longo', <TextAreaField key="b" label="Campo" error="Informe o campo." />],
    ['lista', <SelectField key="c" label="Campo" error="Informe o campo." />],
    ['caixa', <CheckboxField key="d" label="Campo" error="Informe o campo." />],
])('o erro aparece em texto e fica ligado ao campo de %s', (_, componente) => {
    render(componente);

    const campo = screen.getByLabelText('Campo');
    const erro = screen.getByRole('alert');

    expect(erro.textContent).toBe('Informe o campo.');
    expect(campo.getAttribute('aria-invalid')).toBe('true');
    expect(campo.getAttribute('aria-describedby')).toBe(erro.id);
});

test('o indicador de passos diz em texto onde a pessoa está', () => {
    render(<Stepper current={2} total={3} label="Passo 2 de 3 · Detalhes" />);

    expect(screen.getByText('Passo 2 de 3 · Detalhes')).toBeTruthy();
});

test('o botão flutuante tem nome para o leitor de tela', () => {
    render(<WhatsAppFab href="https://wa.me/" label="Falar no WhatsApp" />);

    expect(screen.getByRole('link', { name: 'Falar no WhatsApp' }).getAttribute('href')).toBe('https://wa.me/');
});
