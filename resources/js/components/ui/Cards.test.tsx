import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, expect, test } from 'vitest';
import { Skate } from '@/components/ui/icones';
import { ProjectCard } from '@/components/ui/ProjectCard';
import { ServiceCard } from '@/components/ui/ServiceCard';

afterEach(cleanup);

const foto = { src: '/foto.jpg', alt: 'Pista de skate à noite', width: 1200, height: 900 };

test('o card de serviço inteiro é um link, com título, foto e chamada', () => {
    render(
        <ServiceCard
            title={['Pistas de', 'skate']}
            description="Estrutura metálica."
            cta="Saiba mais"
            href="/orcamento?servico=skate"
            photo={foto}
            icon={Skate}
        />,
    );

    expect(screen.getByRole('link').getAttribute('href')).toBe('/orcamento?servico=skate');
    expect(screen.getByRole('heading', { level: 3, name: 'Pistas de skate' })).toBeTruthy();

    const imagem = screen.getByRole('img', { name: 'Pista de skate à noite' });
    expect(imagem.getAttribute('loading')).toBe('lazy');
    expect(imagem.getAttribute('width')).toBe('1200');
});

test('o card de obra mostra a ficha e só vira link quando a obra tem página', () => {
    const { rerender } = render(<ProjectCard name="[Nome da obra]" details={['Skate', '[Cidade]', '[Ano]']} photo={foto} />);

    expect(screen.getByText(/Skate · \[Cidade\] · \[Ano\]/)).toBeTruthy();
    expect(screen.queryByRole('link')).toBeNull();

    rerender(<ProjectCard name="[Nome da obra]" details={['Skate']} photo={foto} href="/projetos/pista" />);

    expect(screen.getByRole('link').getAttribute('href')).toBe('/projetos/pista');
});
