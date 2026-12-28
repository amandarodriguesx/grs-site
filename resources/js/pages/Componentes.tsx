import { Head } from '@inertiajs/react';
import type { LucideIcon } from 'lucide-react';
import { PersonRunning, Warehouse } from 'lucide-react';
import type { ReactNode } from 'react';
import { Button, ButtonLink } from '@/components/ui/Button';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { CheckboxField, SelectField, TextAreaField, TextField } from '@/components/ui/Field';
import { BolaDeFutebol, CorteALaser, Skate } from '@/components/ui/icones';
import { ProjectCard } from '@/components/ui/ProjectCard';
import { ServiceCard } from '@/components/ui/ServiceCard';
import { Stepper } from '@/components/ui/Stepper';
import { WhatsAppFab } from '@/components/ui/WhatsAppFab';
import obra from '../../images/obras/quadra.jpg';
import estrutura from '../../images/servicos/estrutura.jpg';
import laser from '../../images/servicos/laser.jpg';
import parkour from '../../images/servicos/parkour.jpg';
import quadra from '../../images/servicos/quadra.jpg';
import skate from '../../images/servicos/skate.jpg';

type Chave = 'quadra' | 'skate' | 'parkour' | 'estrutura' | 'laser';

type Simples =
    | 'titulo'
    | 'botoes'
    | 'rotulos'
    | 'servicos'
    | 'obras'
    | 'formulario'
    | 'orcamento'
    | 'conheca'
    | 'voltar'
    | 'ver_projetos'
    | 'whatsapp'
    | 'nossos_servicos'
    | 'orcamento_online'
    | 'nome_da_obra'
    | 'saiba_mais'
    | 'alt_obra'
    | 'passo'
    | 'nome'
    | 'whatsapp_campo'
    | 'erro_whatsapp'
    | 'prazo'
    | 'descricao'
    | 'opcional'
    | 'consentimento';

type Props = {
    textos: Record<Simples, string> & {
        ficha: string[];
        prazos: string[];
        cards: Record<Chave, { titulo: [string, string]; descricao: string; alt: string }>;
    };
};

const CARDS: { chave: Chave; src: string; icon: LucideIcon }[] = [
    { chave: 'quadra', src: quadra, icon: BolaDeFutebol },
    { chave: 'skate', src: skate, icon: Skate },
    { chave: 'parkour', src: parkour, icon: PersonRunning },
    { chave: 'estrutura', src: estrutura, icon: Warehouse },
    { chave: 'laser', src: laser, icon: CorteALaser },
];

function Bloco({ titulo, children }: { titulo: string; children: ReactNode }) {
    return (
        <section className="flex flex-col gap-6">
            <h2 className="heading">{titulo}</h2>
            {children}
        </section>
    );
}

/** Página interna da fase 1: mostra os componentes lado a lado, só no ambiente local. */
export default function Componentes({ textos }: Props) {
    return (
        <>
            <Head title={textos.titulo} />
            <main className="mx-auto flex max-w-site flex-col gap-12 px-4 py-12 lg:px-12">
                <h1 className="display-2xl">{textos.titulo}</h1>

                <Bloco titulo={textos.botoes}>
                    <div className="flex flex-wrap items-center gap-4">
                        <ButtonLink href="/" arrow>
                            {textos.orcamento}
                        </ButtonLink>
                        <ButtonLink href="#servicos" variant="outline" arrow>
                            {textos.conheca}
                        </ButtonLink>
                        <Button variant="secondary">{textos.voltar}</Button>
                        <ButtonLink href="/" variant="ghost" arrow>
                            {textos.ver_projetos}
                        </ButtonLink>
                    </div>
                </Bloco>

                <Bloco titulo={textos.rotulos}>
                    <div className="flex flex-col items-start gap-4">
                        <Eyebrow>{textos.nossos_servicos}</Eyebrow>
                        <Eyebrow variant="rule">{textos.orcamento_online}</Eyebrow>
                        <Eyebrow variant="mark">{textos.ficha.join(' · ')}</Eyebrow>
                    </div>
                </Bloco>

                <Bloco titulo={textos.servicos}>
                    <div id="servicos" className="grid gap-5 lg:grid-cols-4 lg:grid-rows-2">
                        {CARDS.map(({ chave, src, icon }) => (
                            <div key={chave} className={chave === 'quadra' ? 'lg:col-span-2 lg:row-span-2' : ''}>
                                <ServiceCard
                                    title={textos.cards[chave].titulo}
                                    description={textos.cards[chave].descricao}
                                    cta={textos.saiba_mais}
                                    href="/"
                                    photo={{ src, alt: textos.cards[chave].alt, width: 1200, height: 1502 }}
                                    icon={icon}
                                    featured={chave === 'quadra'}
                                />
                            </div>
                        ))}
                    </div>
                </Bloco>

                <Bloco titulo={textos.obras}>
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        <ProjectCard
                            name={textos.nome_da_obra}
                            details={textos.ficha}
                            photo={{ src: obra, alt: textos.alt_obra, width: 1200, height: 900 }}
                        />
                    </div>
                </Bloco>

                <Bloco titulo={textos.formulario}>
                    <form className="flex max-w-xl flex-col gap-5 bg-surface p-6">
                        <Stepper current={2} total={3} label={textos.passo} />
                        <TextField label={textos.nome} autoComplete="name" />
                        <TextField label={textos.whatsapp_campo} type="tel" error={textos.erro_whatsapp} />
                        <SelectField label={textos.prazo}>
                            {textos.prazos.map((prazo) => (
                                <option key={prazo}>{prazo}</option>
                            ))}
                        </SelectField>
                        <TextAreaField label={textos.descricao} hint={textos.opcional} />
                        <CheckboxField label={textos.consentimento} />
                    </form>
                </Bloco>
            </main>
            <WhatsAppFab href="https://wa.me/" label={textos.whatsapp} />
        </>
    );
}
