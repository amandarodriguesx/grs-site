import { useT } from '@/i18n/useT';
import { useRotas } from '@/sections/useRotas';

/** Links do topo e do menu do celular. "Galeria" entra na fase 2, com a página dela. */
export function useItensDoMenu() {
    const t = useT();
    const { inicio, naHome, secaoDaHome } = useRotas();

    return [
        { texto: t('layout.nav.inicio'), href: inicio, atual: naHome },
        { texto: t('layout.nav.empresa'), href: secaoDaHome('sobre'), atual: false },
        { texto: t('layout.nav.servicos'), href: secaoDaHome('servicos'), atual: false },
        { texto: t('layout.nav.projetos'), href: secaoDaHome('projetos'), atual: false },
        // O rodapé está em todas as páginas.
        { texto: t('layout.nav.contato'), href: '#contato', atual: false },
    ];
}
