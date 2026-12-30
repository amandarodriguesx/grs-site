import type { FocusEvent, PointerEvent, ReactNode } from 'react';
import { useEffect, useRef, useState } from 'react';
import { Imagem } from '@/components/ui/Imagem';
import { useAbaVisivel, usePaginaCarregada, useReduzirMovimento } from '@/lib/navegador';
import type { Foto } from '@/types/foto';

const INTERVALO = 4000;

type Troca = { escolhida: number; anterior: number | null };

type Props = {
    /** A primeira é a principal. Com uma só, o fundo fica fixo e sem indicadores. */
    fotos: { foto: Foto; rotulo: string }[];
    /** Nome do grupo de indicadores, para o leitor de tela. */
    rotulo: string;
    /** Título, texto e botões, que nunca mudam com a foto. */
    children: ReactNode;
};

/** Fundo do hero. Regras em docs/02-design-system.md, "Fundo do hero em carrossel". */
export function HeroCarousel({ fotos, rotulo, children }: Props) {
    const carregou = usePaginaCarregada();
    const semMovimento = useReduzirMovimento();
    const abaVisivel = useAbaVisivel();
    const [{ escolhida, anterior }, setTroca] = useState<Troca>({ escolhida: 0, anterior: null });
    const [parado, setParado] = useState(false);
    const [comMouse, setComMouse] = useState(false);
    const [comFoco, setComFoco] = useState(false);
    const imagens = useRef<(HTMLImageElement | null)[]>([]);

    // As outras fotos só entram na página depois que a primeira já apareceu.
    const emUso = carregou && !semMovimento ? fotos : fotos.slice(0, 1);
    const total = emUso.length;
    const atual = total > 1 ? escolhida : 0;
    const trocando = total > 1 && !parado && !comMouse && !comFoco && abaVisivel;

    useEffect(() => {
        if (!trocando) {
            return;
        }

        const pronta = (indice: number) => (imagens.current[indice]?.naturalWidth ?? 0) > 0;

        const relogio = setInterval(() => {
            // Pula foto que ainda não chegou ou que falhou, para o fundo nunca ficar vazio.
            setTroca((de) => {
                for (let passo = 1; passo < total; passo++) {
                    const indice = (de.escolhida + passo) % total;

                    if (pronta(indice)) {
                        return { escolhida: indice, anterior: de.escolhida };
                    }
                }

                return de;
            });
        }, INTERVALO);

        return () => clearInterval(relogio);
    }, [trocando, total]);

    const escolher = (indice: number) => {
        setTroca((de) => (de.escolhida === indice ? de : { escolhida: indice, anterior: de.escolhida }));
        setParado(true);
    };

    // Se as duas ficassem meio transparentes ao mesmo tempo, o fundo escuro apareceria no meio da troca.
    const camada = (indice: number) => {
        if (indice === atual) {
            return anterior === null ? 'z-10' : 'z-10 animate-surgir motion-reduce:animate-none';
        }

        return indice === anterior ? '' : 'opacity-0';
    };

    return (
        <section
            className="relative flex min-h-170 flex-col overflow-hidden bg-surface lg:min-h-190"
            onFocus={() => setComFoco(true)}
            onBlur={(evento: FocusEvent) => setComFoco(evento.currentTarget.contains(evento.relatedTarget))}
        >
            <div className="absolute inset-0 isolate">
                {emUso.map(({ foto }, indice) => (
                    <div key={foto.src} aria-hidden={indice !== atual} className={`absolute inset-0 ${camada(indice)}`}>
                        <Imagem
                            ref={(imagem) => {
                                imagens.current[indice] = imagem;
                            }}
                            foto={foto}
                            prioridade={indice === 0 ? 'alta' : 'baixa'}
                            className="size-full object-cover"
                        />
                    </div>
                ))}
            </div>
            <div aria-hidden="true" className="absolute inset-0 scrim-hero" />
            <div aria-hidden="true" className="absolute inset-x-0 top-0 h-30 scrim-top" />

            <div className="relative flex flex-1 items-center pt-20">
                <div className="mx-auto w-full max-w-site px-4 pt-12 pb-24 lg:px-12">{children}</div>
            </div>

            {total > 1 && (
                <div className="absolute inset-x-0 bottom-10">
                    <div className="mx-auto flex max-w-site px-4 lg:px-12">
                        <div
                            role="group"
                            aria-label={rotulo}
                            className="flex gap-2"
                            // Só o mouse: um toque na tela também dispara este evento e deixaria o carrossel preso.
                            onPointerEnter={(evento: PointerEvent) => setComMouse(evento.pointerType === 'mouse')}
                            onPointerLeave={() => setComMouse(false)}
                        >
                            {emUso.map((item, indice) => (
                                <button
                                    key={item.foto.src}
                                    type="button"
                                    aria-label={item.rotulo}
                                    aria-pressed={indice === atual}
                                    onClick={() => escolher(indice)}
                                    className="group/traco flex h-11 w-12 cursor-pointer items-center"
                                >
                                    <span className="h-0.75 w-full rounded-sm bg-line-strong transition-colors duration-150 group-hover/traco:bg-ink group-aria-pressed/traco:bg-accent group-aria-pressed/traco:shadow-glow-line motion-reduce:transition-none" />
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-0.75 bg-accent shadow-glow-line" />
        </section>
    );
}
