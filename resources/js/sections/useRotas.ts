import { usePage } from '@inertiajs/react';
import * as en from '@/routes/en';
import * as pt from '@/routes/pt';

/** Endereços das páginas no idioma atual, gerados a partir de routes/web.php. */
export function useRotas() {
    const { props, url } = usePage();
    const rotas = props.idioma.atual === 'en' ? en : pt;
    const inicio = rotas.inicio.url();
    const naHome = url.split(/[?#]/)[0] === inicio;

    return {
        inicio,
        orcamento: rotas.orcamento.url(),
        /** Abre o orçamento com o serviço já marcado. */
        orcamentoDe: (servico: string) => rotas.orcamento.url({ query: { servico } }),
        privacidade: rotas.privacidade.url(),
        naHome,
        /** Na home, a âncora só rola a página. Nas outras, leva à home e depois rola. */
        secaoDaHome: (id: string) => (naHome ? `#${id}` : `${inicio}#${id}`),
    };
}
