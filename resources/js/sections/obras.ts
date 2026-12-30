import type { ImagemGerada } from '@/types/foto';
import estrutura from '../../images/obras/estrutura.jpg?w=400;800;1200&format=avif;webp;jpg&as=picture';
import quadra from '../../images/obras/quadra.jpg?w=400;800;1200&format=avif;webp;jpg&as=picture';
import skate from '../../images/obras/skate.jpg?w=400;800;1200&format=avif;webp;jpg&as=picture';

/** Foto de cada obra, pelo código. Na fase 2 ela passa a vir do painel (ADR 0011). */
export const FOTOS_DAS_OBRAS: Partial<Record<string, ImagemGerada>> = {
    'exemplo-quadra': quadra,
    'exemplo-skate': skate,
    'exemplo-estrutura': estrutura,
};
