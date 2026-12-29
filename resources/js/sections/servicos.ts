import type { LucideIcon } from 'lucide-react';
import { PersonRunning, Warehouse } from 'lucide-react';
import { BolaDeFutebol, CorteALaser, Skate } from '@/components/ui/icones';
import type { ImagemGerada } from '@/types/foto';
import estrutura from '../../images/servicos/estrutura.jpg?w=400;800;1200&format=avif;webp;jpg&as=picture';
import laser from '../../images/servicos/laser.jpg?w=400;800;1200&format=avif;webp;jpg&as=picture';
import parkour from '../../images/servicos/parkour.jpg?w=400;800;1200&format=avif;webp;jpg&as=picture';
import quadra from '../../images/servicos/quadra.jpg?w=400;800;1200&format=avif;webp;jpg&as=picture';
import skate from '../../images/servicos/skate.jpg?w=400;800;1200&format=avif;webp;jpg&as=picture';

type Visual = { imagem: ImagemGerada; focal: string; icone: LucideIcon };

/** Foto e ícone de cada serviço, pelo código. Na fase 2 a foto passa a vir do painel (ADR 0011). */
export const VISUAL_DOS_SERVICOS: Partial<Record<string, Visual>> = {
    quadras: { imagem: quadra, focal: 'focal-servico-quadra', icone: BolaDeFutebol },
    skate: { imagem: skate, focal: 'focal-servico-skate', icone: Skate },
    parkour: { imagem: parkour, focal: 'focal-servico-parkour', icone: PersonRunning },
    estruturas: { imagem: estrutura, focal: 'focal-servico-estrutura', icone: Warehouse },
    laser: { imagem: laser, focal: 'focal-servico-laser', icone: CorteALaser },
};
