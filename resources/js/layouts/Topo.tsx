import { Link, usePage } from '@inertiajs/react';
import { Calculator } from 'lucide-react';
import { Icon } from '@/components/ui/Icon';
import { useT } from '@/i18n/useT';
import { LinkDoSite } from '@/layouts/LinkDoSite';
import { MenuDoCelular } from '@/layouts/MenuDoCelular';
import { useItensDoMenu } from '@/layouts/useItensDoMenu';
import { registrarEvento } from '@/lib/analytics';
import { useRolou } from '@/lib/useRolou';
import { useRotas } from '@/sections/useRotas';

type Props = {
    /** A página começa com uma foto: o topo fica transparente sobre ela até a página rolar. */
    sobreFoto: boolean;
};

export function Topo({ sobreFoto }: Props) {
    const { name } = usePage().props;
    const t = useT();
    const rotas = useRotas();
    const itens = useItensDoMenu();
    const transparente = !useRolou() && sobreFoto;

    return (
        <header
            className={`inset-x-0 top-0 z-50 border-b transition-colors duration-200 motion-reduce:transition-none ${sobreFoto ? 'fixed' : 'sticky'} ${transparente ? 'border-transparent' : 'border-line bg-bg'}`}
        >
            <div className="mx-auto flex max-w-site items-center justify-between gap-6 px-4 py-4 lg:px-12">
                <Link href={rotas.inicio} className="flex min-h-11 items-center">
                    <img src="/brand/grs-wordmark.svg" alt={name} width={1957} height={606} className="h-7 w-auto lg:h-9" />
                </Link>

                <nav aria-label={t('layout.nav.rotulo')} className="hidden lg:block">
                    <ul className="flex items-center gap-8">
                        {itens.map(({ texto, href, atual }) => (
                            <li key={texto}>
                                <LinkDoSite
                                    href={href}
                                    atual={atual}
                                    className="flex min-h-11 items-center border-b-2 border-transparent text-sm font-semibold tracking-wider uppercase transition-colors duration-150 hover:text-accent aria-[current=page]:border-accent aria-[current=page]:text-accent motion-reduce:transition-none"
                                >
                                    {texto}
                                </LinkDoSite>
                            </li>
                        ))}
                    </ul>
                </nav>

                <Link
                    href={rotas.orcamento}
                    onClick={() => registrarEvento('orcamento_clicado', { origem: 'topo' })}
                    className="hidden min-h-12 items-center gap-3 rounded-md border-2 border-accent px-4 text-sm leading-tight font-semibold tracking-wider uppercase shadow-glow-soft transition-shadow duration-150 hover:shadow-glow-accent motion-reduce:transition-none lg:flex"
                >
                    <span className="text-accent">
                        <Icon icon={Calculator} />
                    </span>
                    <span className="max-w-24">{t('layout.cta.orcamento')}</span>
                </Link>

                <MenuDoCelular />
            </div>
        </header>
    );
}
