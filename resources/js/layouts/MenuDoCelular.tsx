import { Menu, X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { ButtonLink } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { useT } from '@/i18n/useT';
import { LinkDoSite } from '@/layouts/LinkDoSite';
import { SeletorDeIdioma } from '@/layouts/SeletorDeIdioma';
import { useItensDoMenu } from '@/layouts/useItensDoMenu';
import { registrarEvento } from '@/lib/analytics';
import { useRotas } from '@/sections/useRotas';

const BOTAO = 'flex size-11 cursor-pointer items-center justify-center rounded-md border-2 border-accent text-ink';

/** Menu em tela cheia. O <dialog> do navegador cuida do foco, da tecla Esc e de travar o que está atrás. */
export function MenuDoCelular() {
    const t = useT();
    const { orcamento } = useRotas();
    const itens = useItensDoMenu();
    const dialogo = useRef<HTMLDialogElement>(null);
    const abridor = useRef<HTMLButtonElement>(null);
    const fechar = () => dialogo.current?.close();

    // Ao girar ou alargar a tela até o topo de desktop, o botão some e o menu não pode ficar aberto.
    useEffect(() => {
        const conferir = () => {
            if (abridor.current?.offsetParent === null) {
                dialogo.current?.close();
            }
        };

        window.addEventListener('resize', conferir);

        return () => window.removeEventListener('resize', conferir);
    }, []);

    return (
        <div className="lg:hidden">
            <button
                ref={abridor}
                type="button"
                aria-label={t('layout.nav.abrir_menu')}
                aria-haspopup="dialog"
                onClick={() => dialogo.current?.showModal()}
                className={BOTAO}
            >
                <Icon icon={Menu} size="sm" />
            </button>

            <dialog
                ref={dialogo}
                aria-label={t('layout.nav.rotulo')}
                className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none flex-col overflow-y-auto bg-bg px-4 py-4 text-ink open:flex"
            >
                <div className="flex items-center justify-between">
                    <img src="/brand/grs-wordmark.svg" alt="" width={1957} height={606} className="h-7 w-auto" />
                    <button type="button" aria-label={t('layout.nav.fechar_menu')} onClick={fechar} className={BOTAO}>
                        <Icon icon={X} size="sm" />
                    </button>
                </div>

                <nav aria-label={t('layout.nav.rotulo')} className="my-auto py-8">
                    <ul className="flex flex-col">
                        {itens.map(({ texto, href, atual }) => (
                            <li key={texto} className="border-b border-line">
                                <LinkDoSite
                                    href={href}
                                    atual={atual}
                                    onClick={fechar}
                                    className="heading flex min-h-14 items-center aria-[current=page]:text-accent"
                                >
                                    {texto}
                                </LinkDoSite>
                            </li>
                        ))}
                    </ul>
                </nav>

                <div className="flex flex-wrap items-center justify-between gap-4">
                    <ButtonLink
                        href={orcamento}
                        arrow
                        onClick={() => {
                            registrarEvento('orcamento_clicado', { origem: 'menu' });
                            fechar();
                        }}
                    >
                        {t('layout.cta.orcamento')}
                    </ButtonLink>
                    <SeletorDeIdioma />
                </div>
            </dialog>
        </div>
    );
}
